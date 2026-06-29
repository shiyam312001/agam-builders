"use client";

import { useRef } from "react";
import Link from "next/link";
import PropertyCardSmall from "@/components/PropertyCardSmall";

export default function PropertyCarousel({ title, properties, viewAllHref = "/properties" }) {
  const scrollRef = useRef(null);

  function scroll(dir) {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 260, behavior: "smooth" });
    }
  }

  if (!properties?.length) return null;

  return (
    <section className="py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="section-title">{title}</h2>
          <Link
            href={viewAllHref}
            className="text-sm font-semibold text-[var(--purple)] hover:underline flex items-center gap-1"
          >
            View all
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => scroll(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-[var(--purple)] border border-gray-100 -ml-2"
            aria-label="Previous"
          >
            ‹
          </button>
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto hide-scrollbar pb-2 px-1"
          >
            {properties.map((p) => (
              <PropertyCardSmall key={p.id} property={p} />
            ))}
          </div>
          <button
            type="button"
            onClick={() => scroll(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-[var(--purple)] shadow-md flex items-center justify-center text-white -mr-2"
            aria-label="Next"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
