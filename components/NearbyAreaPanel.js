"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const PropertyMap = dynamic(() => import("@/components/PropertyMap"), {
  ssr: false,
  loading: () => <div className="h-48 bg-gray-100 rounded-xl animate-pulse" />,
});

const AMENITY_ROWS = [
  { key: "hospitals", label: "Hospitals", icon: "🏥" },
  { key: "schools", label: "Schools", icon: "🏫" },
  { key: "supermarkets", label: "Markets", icon: "🛒" },
  { key: "transit", label: "Transit", icon: "🚌" },
];

export default function NearbyAreaPanel({ lat, lon, title = "Nearby Highlights" }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!lat || !lon) {
      setLoading(false);
      return;
    }

    fetch(`/api/nearby-properties?lat=${lat}&lon=${lon}&radius=5000`)
      .then((res) => res.json())
      .then(setData)
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [lat, lon]);

  if (loading) {
    return <p className="text-sm text-[var(--text-muted)]">Loading nearby amenities…</p>;
  }

  if (!data) {
    return <p className="text-sm text-[var(--text-muted)]">Could not load nearby area data.</p>;
  }

  return (
    <div className="space-y-4">
      {data.livability && (
        <div className="p-4 rounded-lg" style={{ background: "var(--purple-muted)" }}>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[var(--text-muted)] uppercase">Livability Score</p>
              <p className="font-bold text-[var(--purple)]">{data.livability.label}</p>
            </div>
            <p className="text-3xl font-bold text-[var(--purple)]">{data.livability.score}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {AMENITY_ROWS.map(({ key, label, icon }) => {
          const group = data.amenities?.[key];
          return (
            <div key={key} className="text-center p-3 rounded-lg border border-[var(--border)]">
              <p className="text-lg">{icon}</p>
              <p className="text-xl font-bold text-[var(--purple)]">{group?.count ?? 0}</p>
              <p className="text-xs text-[var(--text-muted)]">{label}</p>
              {group?.nearest && (
                <p className="text-[10px] text-[var(--text-muted)] mt-1 leading-tight">
                  {group.nearest.distanceDisplay} to nearest
                </p>
              )}
            </div>
          );
        })}
      </div>

      <PropertyMap
        properties={[{ id: "property", lat, lon, title }]}
        amenities={data.amenityMarkers || []}
        center={{ lat, lon }}
        activeId="property"
        className="h-56"
      />
    </div>
  );
}
