import Link from "next/link";
import Image from "next/image";
import SearchBar from "@/components/SearchBar";
import PropertyCarousel from "@/components/PropertyCarousel";
import NearbyPropertiesSection from "@/components/NearbyPropertiesSection";
import { featuredProperties, propertyCategories, siteConfig, testimonials } from "@/lib/content";

export default function HomePage() {
  const featured = featuredProperties.filter((p) => p.sections?.includes("featured"));
  const best = featuredProperties.filter((p) => p.sections?.includes("best"));
  const hot = featuredProperties.filter((p) => p.sections?.includes("hot"));
  const recent = featuredProperties.filter((p) => p.sections?.includes("recent"));

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[520px] lg:min-h-[580px] flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
          alt="Agam Builders"
          fill
          className="object-cover"
          priority
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(15,26,46,0.94) 0%, rgba(27,47,75,0.88) 100%)" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-3">
              Build Your <span className="text-gold-on-dark">Dream Home</span> with Agam Builders
            </h1>
            <p className="text-white/80 text-lg mb-8">
              Civil Contractors · Architects · Interior Designers · Palacode, Dharmapuri
            </p>
          </div>
          <SearchBar variant="hero" className="max-w-3xl" />
          <div className="mt-4">
            <Link href="/contact" className="btn-yellow text-sm">
              Get Free Quote — {siteConfig.phone}
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-10 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title text-center mb-8">
            Our Construction & Design Services
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {propertyCategories.map((cat) => (
              <Link
                key={cat.id}
                href={cat.href}
                className="rounded-xl p-6 text-center transition-transform hover:-translate-y-1 border-2"
                style={{ background: cat.bg, borderColor: cat.color }}
              >
                <div className="text-4xl mb-3">{cat.icon}</div>
                <p className="font-semibold text-sm" style={{ color: cat.color }}>{cat.label}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PropertyCarousel title="Featured Projects" properties={featured} />
      <PropertyCarousel title="Our Best Work" properties={best} />
      <PropertyCarousel title="Popular Projects" properties={hot} />

      {/* Promo banner */}
      <section className="py-8 px-4">
        <div
          className="max-w-7xl mx-auto rounded-2xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8"
          style={{ background: "linear-gradient(135deg, var(--purple-dark), var(--purple))" }}
        >
          <div className="text-white max-w-lg">
            <h2 className="text-2xl lg:text-3xl font-bold mb-3">
              Design your dream home in the{" "}
              <span className="text-gold-on-dark">best budget</span> with{" "}
              <span className="text-gold-on-dark">{siteConfig.name}</span>
            </h2>
            <p className="text-white/70 text-sm mb-6">
              Trusted building contractors, architects and interior designers serving Palacode, Dharmapuri and across Tamil Nadu.
            </p>
            <Link href="/contact" className="btn-yellow">Contact Us Today</Link>
          </div>
          <div className="text-6xl">🏗️</div>
        </div>
      </section>

      <PropertyCarousel title="Recent Projects" properties={recent} />

      {/* Testimonials */}
      <section className="py-10 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title text-center mb-2">What Our Clients Say</h2>
          <p className="section-sub text-center mb-8">Real reviews from satisfied customers</p>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="card-white p-6">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-[var(--gold-dark)] text-sm" aria-hidden="true">★</span>
                  ))}
                </div>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
                <p className="font-semibold text-sm text-[var(--text-dark)]">{t.name}</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">{t.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Value banners */}
      <section className="py-8 px-4 space-y-4 max-w-7xl mx-auto">
        <div
          className="rounded-xl p-6 text-center text-white font-semibold text-lg"
          style={{ background: "var(--purple)" }}
        >
          <span className="text-gold-on-dark">{siteConfig.name}</span> — Trusted Civil Contractors & Builders
        </div>
        <div
          className="rounded-xl p-6 text-center text-white font-semibold text-lg"
          style={{ background: "var(--purple-dark)" }}
        >
          Best place to get a design for your dream home in best budget — Call{" "}
          <span className="text-gold-on-dark">7010223430</span>
        </div>
      </section>

      <NearbyPropertiesSection />
    </>
  );
}
