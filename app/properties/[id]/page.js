"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import PropertyCarousel from "@/components/PropertyCarousel";
import NearbyAreaPanel from "@/components/NearbyAreaPanel";
import { getPropertyById, featuredProperties } from "@/lib/content";

const TABS = ["Overview", "Guru Score", "Features", "Property Description", "Activity", "Nearby Highlights"];

export default function PropertyDetailPage() {
  const params = useParams();
  const property = getPropertyById(params.id);
  const [activeTab, setActiveTab] = useState("Overview");
  const [activeImage, setActiveImage] = useState(0);
  const [visitForm, setVisitForm] = useState({ name: "", phone: "" });

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center">
          <p className="text-4xl mb-4">🏚️</p>
          <h1 className="font-bold text-xl mb-2">Property not found</h1>
          <Link href="/properties" className="btn-yellow mt-4">Browse Properties</Link>
        </div>
      </div>
    );
  }

  const images = property.images || [property.image];
  const recent = featuredProperties.filter((p) => p.id !== property.id).slice(0, 4);

  const contactLabel =
    property.postedByRole === "Owner" ? "Contact Owner" :
    property.postedByRole === "Dealer" ? "Contact Dealer" : "Contact Seller";

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-page)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <nav className="text-sm text-[var(--text-muted)] mb-4">
          <Link href="/" className="hover:text-[var(--purple)]">Home</Link>
          <span className="mx-2">›</span>
          <Link href="/properties" className="hover:text-[var(--purple)]">Properties</Link>
          <span className="mx-2">›</span>
          <span className="text-[var(--text-dark)]">{property.shortTitle}</span>
        </nav>

        {/* Title row */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl lg:text-2xl font-bold text-[var(--text-dark)] mb-1">
              {property.title}
            </h1>
            <p className="text-sm text-[var(--text-muted)]">
              in {property.location} · Posted on: {property.postedOn}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div>
              <p className="text-2xl font-bold text-[var(--text-dark)]">{property.priceDisplay}</p>
              {property.pricePerAcre && (
                <p className="text-xs text-[var(--text-muted)]">
                  Per Acre / {property.pricePerAcre}
                  {property.negotiable && " (Price Negotiable)"}
                </p>
              )}
            </div>
            <Link href="/contact" className="btn-yellow">{contactLabel}</Link>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-6 border-b border-[var(--border)] mb-6 overflow-x-auto hide-scrollbar">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className="pb-3 text-sm font-medium whitespace-nowrap transition-colors"
              style={{
                color: activeTab === tab ? "var(--purple)" : "var(--text-muted)",
                borderBottom: activeTab === tab ? "2px solid var(--purple)" : "2px solid transparent",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-6">
          {/* Main column */}
          <div className="space-y-6">
            {/* Gallery */}
            <div className="card-white overflow-hidden">
              <div className="relative h-64 lg:h-80">
                <Image
                  src={images[activeImage]}
                  alt={property.title}
                  fill
                  className="object-cover"
                />
                {property.tag === "Featured" && (
                  <span className="badge-featured absolute top-4 left-4">Featured</span>
                )}
              </div>
              {images.length > 1 && (
                <div className="flex gap-2 p-3">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveImage(i)}
                      className="w-16 h-12 rounded overflow-hidden border-2"
                      style={{ borderColor: activeImage === i ? "var(--purple)" : "transparent" }}
                    >
                      <Image src={img} alt="" width={64} height={48} className="object-cover w-full h-full" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Guru Score */}
            {(activeTab === "Overview" || activeTab === "Guru Score") && (
              <div
                className="card-white p-6"
                style={{ border: "2px solid rgba(0,119,237,0.15)" }}
              >
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  Guru Property Score
                  <span className="badge-tag">{property.score}/100</span>
                </h3>
                <div className="grid sm:grid-cols-4 gap-4">
                  {[
                    { label: "Location", score: property.score },
                    { label: "Growth", score: Math.min(property.score + 5, 100) },
                    { label: "Price Fairness", score: property.score - 3 },
                    { label: "Risk Index", score: 100 - (property.score % 20) },
                  ].map((item) => (
                    <div key={item.label} className="text-center p-4 rounded-lg" style={{ background: "var(--purple-muted)" }}>
                      <p className="text-2xl font-bold text-[var(--purple)]">{item.score}</p>
                      <p className="text-xs text-[var(--text-muted)] mt-1">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Features */}
            {(activeTab === "Overview" || activeTab === "Features") && (
              <div className="card-white p-6">
                <h3 className="font-semibold mb-4">Features</h3>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <div><span className="text-[var(--text-muted)]">Ownership</span><p className="font-medium">{property.ownership}</p></div>
                  <div><span className="text-[var(--text-muted)]">Govt. Approved</span><p className="font-medium">{property.govtApproved}</p></div>
                  <div><span className="text-[var(--text-muted)]">Authority</span><p className="font-medium">{property.authority}</p></div>
                  <div><span className="text-[var(--text-muted)]">Possession</span><p className="font-medium">{property.possession}</p></div>
                </div>
              </div>
            )}

            {/* Description */}
            {(activeTab === "Overview" || activeTab === "Property Description") && (
              <div className="card-white p-6">
                <h3 className="font-semibold mb-3">Property Description</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{property.description}</p>
              </div>
            )}

            {/* Activity */}
            {(activeTab === "Overview" || activeTab === "Activity") && (
              <div className="card-white p-6">
                <h3 className="font-semibold mb-4">Activity on the Property</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-4 rounded-lg" style={{ background: "var(--purple-muted)" }}>
                    <p className="text-2xl font-bold text-[var(--purple)]">{property.views}</p>
                    <p className="text-xs text-[var(--text-muted)]">People Viewed</p>
                  </div>
                  <div className="p-4 rounded-lg" style={{ background: "var(--purple-muted)" }}>
                    <p className="text-2xl font-bold text-[var(--purple)]">{property.wishlisted}</p>
                    <p className="text-xs text-[var(--text-muted)]">Wishlisted</p>
                  </div>
                  <div className="p-4 rounded-lg" style={{ background: "var(--purple-muted)" }}>
                    <p className="text-2xl font-bold text-[var(--purple)]">{property.contacted}</p>
                    <p className="text-xs text-[var(--text-muted)]">Contacted</p>
                  </div>
                </div>
              </div>
            )}

            {/* Nearby */}
            {(activeTab === "Overview" || activeTab === "Nearby Highlights") && (
              <div className="card-white p-6">
                <h3 className="font-semibold mb-4">Property Location & Nearby Amenities</h3>
                <NearbyAreaPanel
                  lat={property.lat}
                  lon={property.lon}
                  title={property.shortTitle}
                />
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="card-white p-5">
              <h3 className="font-semibold mb-4">Property Overview</h3>
              <dl className="space-y-3 text-sm">
                {property.dimension && (
                  <div className="flex justify-between"><dt className="text-[var(--text-muted)]">Dimension</dt><dd className="font-medium">{property.dimension}</dd></div>
                )}
                <div className="flex justify-between"><dt className="text-[var(--text-muted)]">Area</dt><dd className="font-medium">{property.areaDisplay}</dd></div>
                <div className="flex justify-between"><dt className="text-[var(--text-muted)]">Govt. Approved</dt><dd className="font-medium">{property.govtApproved}</dd></div>
                <div className="flex justify-between"><dt className="text-[var(--text-muted)]">Facing</dt><dd className="font-medium">{property.facing}</dd></div>
                <div className="flex justify-between"><dt className="text-[var(--text-muted)]">Authority</dt><dd className="font-medium">{property.authority}</dd></div>
                <div className="flex justify-between"><dt className="text-[var(--text-muted)]">Possession</dt><dd className="font-medium">{property.possession}</dd></div>
              </dl>
            </div>

            <div className="card-white p-5">
              <h3 className="font-semibold mb-3">Posted By</h3>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white" style={{ background: "var(--purple)" }}>
                  {property.postedBy[0]}
                </div>
                <div>
                  <p className="font-semibold text-sm">{property.postedBy}</p>
                  <p className="text-xs text-[var(--text-muted)]">{property.postedByRole}</p>
                </div>
              </div>
              <Link href="/contact" className="btn-yellow w-full text-sm py-2">{contactLabel}</Link>
            </div>

            <div className="card-white p-5">
              <h3 className="font-semibold mb-4">Schedule a Visit</h3>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  window.location.href = `/contact?name=${encodeURIComponent(visitForm.name)}&phone=${visitForm.phone}`;
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  placeholder="Name"
                  value={visitForm.name}
                  onChange={(e) => setVisitForm({ ...visitForm, name: e.target.value })}
                  className="input-field"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  value={visitForm.phone}
                  onChange={(e) => setVisitForm({ ...visitForm, phone: e.target.value })}
                  className="input-field"
                  required
                />
                <button type="submit" className="btn-yellow w-full">Schedule a Visit</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <PropertyCarousel title="Recent Properties" properties={recent} />
    </div>
  );
}
