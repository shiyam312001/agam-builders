"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const PROPERTY_TYPES = [
  { value: "", label: "Select Property" },
  { value: "Apartment", label: "Apartment" },
  { value: "Villa", label: "Independent House / Villa" },
  { value: "Plot", label: "Plot / Land" },
  { value: "Commercial", label: "Commercial" },
  { value: "PG", label: "PG / Hostel" },
];

const INTENTS = [
  { value: "buy", label: "Buy" },
  { value: "rent", label: "Rent" },
];

export default function SearchBar({
  variant = "hero",
  defaultIntent = "buy",
  defaultQuery = "",
  defaultType = "",
  className = "",
}) {
  const router = useRouter();
  const [intent, setIntent] = useState(defaultIntent);
  const [query, setQuery] = useState(defaultQuery);
  const [propertyType, setPropertyType] = useState(defaultType);

  function handleSearch(e) {
    e?.preventDefault();
    const params = new URLSearchParams();
    if (intent) params.set("intent", intent);
    if (query.trim()) params.set("q", query.trim());
    if (propertyType) params.set("category", propertyType);
    router.push(`/properties?${params.toString()}`);
  }

  if (variant === "compact") {
    return (
      <form onSubmit={handleSearch} className={`flex items-center gap-2 ${className}`}>
        <select
          value={intent}
          onChange={(e) => setIntent(e.target.value)}
          className="select-field py-2 text-sm rounded-lg"
          style={{ minWidth: "80px" }}
        >
          {INTENTS.map((i) => (
            <option key={i.value} value={i.value}>{i.label}</option>
          ))}
        </select>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Palacode, Dharmapuri..."
          className="input-field py-2 text-sm flex-1 rounded-lg"
        />
        <button type="submit" className="btn-yellow py-2 px-4 text-sm rounded-lg">
          Search
        </button>
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSearch}
      className={`bg-white rounded-xl shadow-lg p-2 flex flex-col sm:flex-row items-stretch gap-2 ${className}`}
    >
      <select
        value={propertyType}
        onChange={(e) => setPropertyType(e.target.value)}
        className="select-field sm:min-w-[160px] border-0 bg-transparent"
      >
        {PROPERTY_TYPES.map((t) => (
          <option key={t.value} value={t.value}>{t.label}</option>
        ))}
      </select>
      <div className="hidden sm:block w-px bg-gray-200 self-stretch" />
      <div className="flex items-center flex-1 gap-2 px-2">
        <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Palacode, Dharmapuri, locality..."
          className="flex-1 border-0 outline-none text-sm py-2 bg-transparent"
        />
      </div>
      <button type="submit" className="btn-yellow rounded-lg px-6 py-3 gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        Search
      </button>
    </form>
  );
}
