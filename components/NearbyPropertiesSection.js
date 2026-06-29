"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { DEFAULT_CENTER } from "@/lib/geo";

const PropertyMap = dynamic(() => import("@/components/PropertyMap"), {
  ssr: false,
  loading: () => (
    <div className="h-64 rounded-xl bg-gray-100 flex items-center justify-center text-sm text-gray-500">
      Loading map…
    </div>
  ),
});

const AMENITY_ROWS = [
  { key: "hospitals", label: "Hospitals", icon: "🏥", color: "#ef4444" },
  { key: "schools", label: "Schools", icon: "🏫", color: "#3b82f6" },
  { key: "supermarkets", label: "Markets", icon: "🛒", color: "#22c55e" },
  { key: "transit", label: "Transit", icon: "🚌", color: "#f59e0b" },
];

export default function NearbyPropertiesSection() {
  const [nearby, setNearby] = useState([]);
  const [amenityMarkers, setAmenityMarkers] = useState([]);
  const [amenities, setAmenities] = useState(null);
  const [livability, setLivability] = useState(null);
  const [center, setCenter] = useState(DEFAULT_CENTER);
  const [userLocation, setUserLocation] = useState(null);
  const [locationStatus, setLocationStatus] = useState("loading");
  const [loading, setLoading] = useState(true);

  const loadNearby = useCallback(async (lat, lon, isUserLocation = false) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/nearby-properties?lat=${lat}&lon=${lon}&radius=8000`);
      if (!res.ok) throw new Error("Nearby request failed");
      const data = await res.json();

      setNearby(data.properties || []);
      setAmenityMarkers(data.amenityMarkers || []);
      setAmenities(data.amenities || null);
      setLivability(data.livability || null);
      setCenter(data.center || { lat, lon });

      if (isUserLocation) {
        setUserLocation({ lat, lon });
      }
    } catch {
      setNearby([]);
      setAmenityMarkers([]);
      setAmenities(null);
      setLivability(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocationStatus("unsupported");
      loadNearby(DEFAULT_CENTER.lat, DEFAULT_CENTER.lon, false);
      return;
    }

    setLocationStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocationStatus("granted");
        loadNearby(pos.coords.latitude, pos.coords.longitude, true);
      },
      () => {
        setLocationStatus("denied");
        loadNearby(DEFAULT_CENTER.lat, DEFAULT_CENTER.lon, false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }, [loadNearby]);

  useEffect(() => {
    requestLocation();
  }, [requestLocation]);

  return (
    <section className="py-10 px-4" style={{ background: "var(--purple-muted)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="section-title">Nearby Properties & Amenities</h2>
            <p className="section-sub mt-1">
              {locationStatus === "granted" && userLocation
                ? "Showing listings, hospitals, schools & more near your current location"
                : locationStatus === "denied"
                  ? "Location access denied — showing Palacode, Dharmapuri area. Enable location for accurate results."
                  : locationStatus === "loading"
                    ? "Detecting your location…"
                    : "Explore nearby listings and local amenities"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={requestLocation}
              className="btn-outline-purple text-sm py-2"
            >
              📍 Use my location
            </button>
            <Link href="/properties" className="text-sm font-semibold text-[var(--purple)] hover:underline">
              View all →
            </Link>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-6">
          <div>
            <PropertyMap
              properties={nearby}
              amenities={amenityMarkers}
              userLocation={userLocation}
              center={center}
              showRadius={!!userLocation}
              radiusMeters={8000}
              className="h-72 lg:h-96"
            />
            <div className="flex flex-wrap gap-3 mt-3 text-xs text-[var(--text-muted)]">
              <span className="flex items-center gap-1"><span className="inline-block w-3 h-3 rounded-full bg-[#2563eb] border border-white" /> You</span>
              <span className="flex items-center gap-1"><span className="inline-block w-3 h-3 rounded-full bg-[#C5A028] border border-white" /> Property</span>
              <span className="flex items-center gap-1">🏥 Hospital</span>
              <span className="flex items-center gap-1">🏫 School</span>
              <span className="flex items-center gap-1">🛒 Market</span>
              <span className="flex items-center gap-1">🚌 Transit</span>
            </div>
          </div>

          <div className="space-y-4">
            {livability && (
              <div className="card-white p-5">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="text-xs text-[var(--text-muted)] uppercase tracking-wide font-semibold">
                      Area Livability Score
                    </p>
                    <p className="font-bold text-lg text-[var(--purple)] mt-1">{livability.label}</p>
                  </div>
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-xl text-white flex-shrink-0"
                    style={{ background: "var(--purple)" }}
                  >
                    {livability.score}
                  </div>
                </div>
                <ul className="space-y-2">
                  {livability.highlights.map((line) => (
                    <li key={line} className="text-sm text-[var(--text-muted)] flex gap-2">
                      <span className="text-[var(--gold)]" aria-hidden="true">✓</span>
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {amenities && (
              <div className="grid grid-cols-2 gap-3">
                {AMENITY_ROWS.map(({ key, label, icon, color }) => {
                  const group = amenities[key];
                  return (
                    <div key={key} className="card-white p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span>{icon}</span>
                        <p className="font-semibold text-sm">{label}</p>
                      </div>
                      <p className="text-2xl font-bold" style={{ color }}>
                        {group?.count ?? 0}
                      </p>
                      <p className="text-xs text-[var(--text-muted)] mt-1">
                        {group?.nearest
                          ? `Nearest: ${group.nearest.name} (${group.nearest.distanceDisplay})`
                          : "None found in range"}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            <div>
              <h3 className="font-semibold text-sm mb-3">Nearby Listings</h3>
              {loading ? (
                <p className="text-[var(--text-muted)] text-sm">Loading nearby properties…</p>
              ) : nearby.length === 0 ? (
                <p className="text-[var(--text-muted)] text-sm">No listings found in this area.</p>
              ) : (
                <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-2">
                  {nearby.slice(0, 6).map((p) => {
                    const Card = p.href ? Link : "div";
                    const cardProps = p.href ? { href: p.href } : {};
                    return (
                      <Card
                        key={p.id}
                        {...cardProps}
                        className="card-white flex-shrink-0 w-[200px] p-4 block"
                      >
                        <p className="font-semibold text-sm text-[var(--purple)] truncate">{p.title}</p>
                        {p.priceDisplay && (
                          <p className="text-xs font-semibold text-[var(--text-dark)] mt-1">{p.priceDisplay}</p>
                        )}
                        <p className="text-xs text-[var(--text-muted)] mt-1">{p.building || p.badge}</p>
                        <p className="text-xs text-[var(--text-muted)] mt-1 truncate">📍 {p.location}</p>
                        {p.distanceDisplay && (
                          <p className="text-xs text-[var(--purple)] mt-1 font-medium">{p.distanceDisplay} away</p>
                        )}
                        <span className="badge-tag mt-2 inline-block">{p.tag || "Nearby"}</span>
                      </Card>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
