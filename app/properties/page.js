"use client";

import { useMemo, useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PropertyListCard from "@/components/PropertyListCard";
import PropertyFilters from "@/components/PropertyFilters";
import { featuredProperties } from "@/lib/content";
import { filterProperties, parseSearchParams } from "@/lib/search";

function PropertiesContent() {
  const searchParams = useSearchParams();
  const urlFilters = parseSearchParams(searchParams);

  const [filters, setFilters] = useState({
    intent: urlFilters.intent,
    query: urlFilters.query,
    category: urlFilters.category,
    sort: urlFilters.sort,
    minBudget: urlFilters.minBudget,
    maxBudget: urlFilters.maxBudget,
    minArea: urlFilters.minArea,
    maxArea: urlFilters.maxArea,
    residentialTypes: [],
    commercialTypes: [],
  });

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      intent: urlFilters.intent,
      query: urlFilters.query,
      category: urlFilters.category,
      sort: urlFilters.sort,
    }));
  }, [searchParams]);

  const filtered = useMemo(
    () => filterProperties(featuredProperties, filters),
    [filters]
  );

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-page)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid lg:grid-cols-[280px_1fr] gap-6">
          <div className="hidden lg:block">
            <PropertyFilters filters={filters} onChange={setFilters} />
          </div>

          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="section-title">Featured Properties Available</h1>
                <p className="text-sm text-[var(--text-muted)] mt-1">
                  {filtered.length} properties found
                  {filters.query && ` for "${filters.query}"`}
                </p>
              </div>
              <select
                value={filters.sort}
                onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                className="select-field text-sm py-2"
              >
                <option value="featured">Sort by: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="recent">Most Recent</option>
                <option value="score">Guru Score</option>
              </select>
            </div>

            {/* Mobile filters toggle */}
            <details className="lg:hidden mb-4 card-white p-4">
              <summary className="font-semibold text-sm cursor-pointer">Filters</summary>
              <div className="mt-4">
                <PropertyFilters filters={filters} onChange={setFilters} />
              </div>
            </details>

            <div className="space-y-5">
              {filtered.length > 0 ? (
                filtered.map((property) => (
                  <PropertyListCard key={property.id} property={property} />
                ))
              ) : (
                <div className="card-white p-12 text-center">
                  <p className="text-4xl mb-4">🏚️</p>
                  <p className="text-[var(--text-muted)]">
                    No properties match your search. Try adjusting filters.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-[var(--text-muted)]">Loading properties…</div>}>
      <PropertiesContent />
    </Suspense>
  );
}
