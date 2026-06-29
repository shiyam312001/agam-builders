import { featuredProperties } from "@/lib/content";
import { fallbackAmenities, AMENITY_META } from "@/lib/amenities-fallback";
import {
  DEFAULT_CENTER,
  distanceMeters,
  summarizeCategory,
  computeLivability,
  withDistance,
} from "@/lib/geo";

const OVERPASS_URL = "https://overpass-api.de/api/interpreter";
const DEFAULT_RADIUS = 8000;

function buildPropertyQuery(lat, lon, radius) {
  return `
[out:json][timeout:15];
(
  way["building"="residential"](around:${radius},${lat},${lon});
  way["building"="apartments"](around:${radius},${lat},${lon});
  way["building"="house"](around:${radius},${lat},${lon});
  node["shop"="estate_agent"](around:${radius},${lat},${lon});
);
out center 10;
`;
}

function buildAmenityQuery(lat, lon) {
  return `
[out:json][timeout:15];
(
  node["amenity"="hospital"](around:3000,${lat},${lon});
  way["amenity"="hospital"](around:3000,${lat},${lon});
  node["amenity"="clinic"](around:2000,${lat},${lon});
  node["amenity"="school"](around:2000,${lat},${lon});
  way["amenity"="school"](around:2000,${lat},${lon});
  node["amenity"="college"](around:3000,${lat},${lon});
  node["shop"="supermarket"](around:2000,${lat},${lon});
  node["amenity"="bus_station"](around:2000,${lat},${lon});
  node["public_transport"="stop_position"](around:1500,${lat},${lon});
  node["railway"="station"](around:3000,${lat},${lon});
);
out center 25;
`;
}

function formatBuildingType(tags) {
  if (tags.shop === "estate_agent" || tags.office === "estate_agent") {
    return "Real Estate Office";
  }
  const building = tags.building || "building";
  return building.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function parsePropertyElements(elements) {
  return elements
    .map((el, index) => {
      const lat = el.lat ?? el.center?.lat;
      const lon = el.lon ?? el.center?.lon;
      if (!lat || !lon) return null;

      const tags = el.tags || {};
      const name = tags.name || tags["addr:street"] || formatBuildingType(tags);

      return {
        id: `osm-${el.id ?? index}`,
        title: name,
        location: tags["addr:city"]
          ? `${tags["addr:street"] || name}, ${tags["addr:city"]}`
          : tags["addr:street"] || "Palacode Area",
        type: tags.shop === "estate_agent" ? "Office" : "Nearby",
        building: formatBuildingType(tags),
        lat,
        lon,
        source: "openstreetmap",
        tag: tags.shop === "estate_agent" ? "Agent" : "Nearby",
        badge: formatBuildingType(tags),
      };
    })
    .filter(Boolean);
}

function categorizeAmenity(tags) {
  if (tags.amenity === "hospital" || tags.amenity === "clinic") return "hospital";
  if (tags.amenity === "school" || tags.amenity === "college") return "school";
  if (tags.shop === "supermarket") return "supermarket";
  if (
    tags.amenity === "bus_station" ||
    tags.public_transport === "stop_position" ||
    tags.railway === "station"
  ) {
    return "transit";
  }
  return null;
}

function parseAmenityElements(elements) {
  const seen = new Set();

  return elements
    .map((el, index) => {
      const lat = el.lat ?? el.center?.lat;
      const lon = el.lon ?? el.center?.lon;
      if (!lat || !lon) return null;

      const tags = el.tags || {};
      const category = categorizeAmenity(tags);
      if (!category) return null;

      const name = tags.name || AMENITY_META[category].label;
      const key = `${category}-${name}-${lat.toFixed(4)}-${lon.toFixed(4)}`;
      if (seen.has(key)) return null;
      seen.add(key);

      return {
        id: `amenity-${el.id ?? index}`,
        name,
        category,
        lat,
        lon,
        icon: AMENITY_META[category].icon,
        color: AMENITY_META[category].color,
        source: "openstreetmap",
      };
    })
    .filter(Boolean);
}

function getLocalProperties(lat, lon, radius) {
  return withDistance(
    featuredProperties
      .filter((property) => property.lat && property.lon)
      .map((property) => ({
        id: `local-${property.id}`,
        title: property.shortTitle || property.title,
        location: property.location,
        type: property.type,
        building: property.badge || property.category,
        lat: property.lat,
        lon: property.lon,
        source: "local",
        tag: property.tag || "Listed",
        badge: property.badge,
        priceDisplay: property.priceDisplay,
        href: `/properties/${property.id}`,
      })),
    lat,
    lon
  )
    .filter((property) => property.distance <= radius)
    .slice(0, 12)
    .map(({ distance, ...property }) => property);
}

function getLocalAmenities(lat, lon) {
  const grouped = { hospital: [], school: [], supermarket: [], transit: [] };

  fallbackAmenities.forEach((item) => {
    const maxRadius = AMENITY_META[item.category].radius;
    const distance = distanceMeters(lat, lon, item.lat, item.lon);
    if (distance <= maxRadius) {
      grouped[item.category].push({
        ...item,
        icon: AMENITY_META[item.category].icon,
        color: AMENITY_META[item.category].color,
        source: "local",
        distance,
      });
    }
  });

  return grouped;
}

async function fetchOverpass(query) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(OVERPASS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `data=${encodeURIComponent(query)}`,
      signal: controller.signal,
      next: { revalidate: 3600 },
    });

    clearTimeout(timeout);
    if (!response.ok) return null;
    return response.json();
  } catch {
    clearTimeout(timeout);
    return null;
  }
}

function buildAmenityResponse(rawByCategory, lat, lon) {
  const hospitals = summarizeCategory(rawByCategory.hospital, lat, lon);
  const schools = summarizeCategory(rawByCategory.school, lat, lon);
  const supermarkets = summarizeCategory(rawByCategory.supermarket, lat, lon);
  const transit = summarizeCategory(rawByCategory.transit, lat, lon);

  const summary = { hospitals, schools, supermarkets, transit };

  const mapMarkers = [
    ...hospitals.items,
    ...schools.items,
    ...supermarkets.items,
    ...transit.items,
  ].map(({ distance, ...item }) => item);

  return { summary, mapMarkers };
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const lat = parseFloat(searchParams.get("lat")) || DEFAULT_CENTER.lat;
  const lon = parseFloat(searchParams.get("lon")) || DEFAULT_CENTER.lon;
  const radius = parseInt(searchParams.get("radius") || String(DEFAULT_RADIUS), 10);

  let properties = [];
  let propertySource = "openstreetmap";
  let amenitySource = "openstreetmap";

  const [propertyData, amenityData] = await Promise.all([
    fetchOverpass(buildPropertyQuery(lat, lon, radius)),
    fetchOverpass(buildAmenityQuery(lat, lon)),
  ]);

  if (propertyData?.elements?.length) {
    properties = parsePropertyElements(propertyData.elements);
  }

  let rawAmenities = { hospital: [], school: [], supermarket: [], transit: [] };

  if (amenityData?.elements?.length) {
    const parsed = parseAmenityElements(amenityData.elements);
    parsed.forEach((item) => {
      rawAmenities[item.category].push(item);
    });
  } else {
    amenitySource = "local";
    rawAmenities = getLocalAmenities(lat, lon);
  }

  if (properties.length === 0) {
    properties = getLocalProperties(lat, lon, radius);
    propertySource = "local";
  } else {
    properties = withDistance(properties, lat, lon)
      .slice(0, 12)
      .map(({ distance, ...property }) => property);
  }

  const { summary, mapMarkers } = buildAmenityResponse(rawAmenities, lat, lon);
  const livability = computeLivability(summary, properties.length);

  return Response.json({
    center: { lat, lon },
    radius,
    propertySource,
    amenitySource,
    properties,
    amenities: summary,
    amenityMarkers: mapMarkers,
    livability,
  });
}
