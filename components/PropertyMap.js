"use client";

import { useEffect, useRef } from "react";

const CATEGORY_COLORS = {
  hospital: "#ef4444",
  school: "#3b82f6",
  supermarket: "#22c55e",
  transit: "#f59e0b",
};

export default function PropertyMap({
  properties = [],
  amenities = [],
  userLocation = null,
  center,
  activeId,
  className = "",
  showRadius = false,
  radiusMeters = 8000,
}) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersRef = useRef([]);
  const circleRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current) return;

    let cancelled = false;

    async function initMap() {
      const L = (await import("leaflet")).default;
      if (cancelled || !mapRef.current) return;

      const mapCenter = userLocation || center || (properties[0]
        ? { lat: properties[0].lat, lon: properties[0].lon }
        : { lat: 13.0827, lon: 80.2707 });

      if (!mapInstanceRef.current) {
        mapInstanceRef.current = L.map(mapRef.current, {
          scrollWheelZoom: false,
        }).setView([mapCenter.lat, mapCenter.lon], 14);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap",
          maxZoom: 19,
        }).addTo(mapInstanceRef.current);
      } else {
        mapInstanceRef.current.setView([mapCenter.lat, mapCenter.lon], 14);
      }

      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];

      if (circleRef.current) {
        circleRef.current.remove();
        circleRef.current = null;
      }

      if (showRadius && userLocation) {
        circleRef.current = L.circle([userLocation.lat, userLocation.lon], {
          radius: radiusMeters,
          color: "#0077ED",
          fillColor: "#0077ED",
          fillOpacity: 0.06,
          weight: 1.5,
        }).addTo(mapInstanceRef.current);
      }

      if (userLocation) {
        const userIcon = L.divIcon({
          className: "",
          html: `<div style="position:relative;width:22px;height:22px;">
            <div style="position:absolute;inset:0;background:#2563eb;border:3px solid white;border-radius:50%;box-shadow:0 2px 8px rgba(37,99,235,0.5);"></div>
            <div style="position:absolute;inset:-6px;border:2px solid rgba(37,99,235,0.35);border-radius:50%;"></div>
          </div>`,
          iconSize: [22, 22],
          iconAnchor: [11, 11],
        });

        const userMarker = L.marker([userLocation.lat, userLocation.lon], { icon: userIcon })
          .addTo(mapInstanceRef.current)
          .bindPopup("<strong>You are here</strong><br/>Searching nearby listings & amenities");
        markersRef.current.push(userMarker);
      }

      amenities.forEach((place) => {
        if (!place.lat || !place.lon) return;
        const color = place.color || CATEGORY_COLORS[place.category] || "#6b7280";
        const icon = L.divIcon({
          className: "",
          html: `<div style="width:26px;height:26px;background:${color};border:2px solid white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;box-shadow:0 2px 6px rgba(0,0,0,0.25);">${place.icon || "📍"}</div>`,
          iconSize: [26, 26],
          iconAnchor: [13, 13],
        });

        const marker = L.marker([place.lat, place.lon], { icon })
          .addTo(mapInstanceRef.current)
          .bindPopup(`<strong>${place.name}</strong><br/>${place.category || "Nearby"}`);
        markersRef.current.push(marker);
      });

      const defaultIcon = L.divIcon({
        className: "",
        html: `<div style="width:14px;height:14px;background:#5DD5F3;border:2px solid white;border-radius:50%;box-shadow:0 2px 6px rgba(0,119,237,0.35);"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });

      const activeIcon = L.divIcon({
        className: "",
        html: `<div style="width:18px;height:18px;background:#0077ED;border:2px solid white;border-radius:50%;box-shadow:0 2px 8px rgba(0,119,237,0.45);"></div>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });

      properties.forEach((property) => {
        if (!property.lat || !property.lon) return;
        const isActive = property.id === activeId;
        const marker = L.marker([property.lat, property.lon], {
          icon: isActive ? activeIcon : defaultIcon,
        }).addTo(mapInstanceRef.current);

        const distanceLine = property.distanceDisplay
          ? `<br/><span style="color:#6b7280;font-size:12px;">${property.distanceDisplay} away</span>`
          : "";
        marker.bindPopup(
          `<strong>${property.title || property.shortTitle}</strong>${distanceLine}`
        );
        if (isActive) marker.openPopup();
        markersRef.current.push(marker);
      });

      const boundsPoints = [
        ...(userLocation ? [[userLocation.lat, userLocation.lon]] : []),
        ...properties.filter((p) => p.lat && p.lon).map((p) => [p.lat, p.lon]),
        ...amenities.filter((p) => p.lat && p.lon).map((p) => [p.lat, p.lon]),
      ];

      if (boundsPoints.length > 1) {
        mapInstanceRef.current.fitBounds(boundsPoints, { padding: [40, 40], maxZoom: 15 });
      }
    }

    initMap().catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [properties, amenities, userLocation, center, activeId, showRadius, radiusMeters]);

  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={mapRef}
      className={`rounded-xl overflow-hidden border border-[var(--border)] ${className}`}
      style={{ minHeight: "200px", background: "#e5e7eb" }}
    />
  );
}
