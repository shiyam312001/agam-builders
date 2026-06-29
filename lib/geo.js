export const DEFAULT_CENTER = { lat: 12.3051, lon: 78.0712 };

export function distanceMeters(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const earthRadius = 6371000;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return earthRadius * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistance(meters) {
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

export function withDistance(items, lat, lon) {
  return items
    .map((item) => ({
      ...item,
      distance: distanceMeters(lat, lon, item.lat, item.lon),
      distanceDisplay: formatDistance(distanceMeters(lat, lon, item.lat, item.lon)),
    }))
    .sort((a, b) => a.distance - b.distance);
}

export function summarizeCategory(items, lat, lon) {
  const sorted = withDistance(items, lat, lon);
  return {
    count: sorted.length,
    nearest: sorted[0]
      ? {
          name: sorted[0].name,
          distance: sorted[0].distance,
          distanceDisplay: sorted[0].distanceDisplay,
          lat: sorted[0].lat,
          lon: sorted[0].lon,
        }
      : null,
    items: sorted.slice(0, 8),
  };
}

export function computeLivability(summary, propertyCount) {
  let score = 45;
  const highlights = [];

  const hospital = summary.hospitals;
  const school = summary.schools;
  const market = summary.supermarkets;
  const transit = summary.transit;

  if (hospital.count > 0) {
    score += Math.min(hospital.count * 4, 16);
    highlights.push(
      `${hospital.count} hospital${hospital.count > 1 ? "s" : ""} within 3 km` +
        (hospital.nearest ? ` (nearest ${hospital.nearest.distanceDisplay})` : "")
    );
    if (hospital.nearest?.distance < 1500) score += 8;
  }

  if (school.count > 0) {
    score += Math.min(school.count * 3, 15);
    highlights.push(
      `${school.count} school${school.count > 1 ? "s" : ""} within 2 km` +
        (school.nearest ? ` (nearest ${school.nearest.distanceDisplay})` : "")
    );
    if (school.nearest?.distance < 800) score += 7;
  }

  if (market.count > 0) {
    score += Math.min(market.count * 2, 8);
    highlights.push(`${market.count} supermarket${market.count > 1 ? "s" : ""} nearby`);
  }

  if (transit.count > 0) {
    score += Math.min(transit.count * 2, 6);
    highlights.push(`${transit.count} transit stop${transit.count > 1 ? "s" : ""} nearby`);
  }

  if (propertyCount > 0) {
    score += Math.min(propertyCount * 2, 10);
    highlights.push(`${propertyCount} Agam Builders listings in this area`);
  }

  score = Math.min(Math.round(score), 100);

  let label = "Limited connectivity";
  if (score >= 85) label = "Excellent for families";
  else if (score >= 70) label = "Well connected area";
  else if (score >= 55) label = "Moderate connectivity";

  return { score, label, highlights: highlights.slice(0, 4) };
}
