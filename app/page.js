import Link from "next/link";
import Image from "next/image";
import SearchBar from "@/components/SearchBar";
import PropertyCarousel from "@/components/PropertyCarousel";
import NearbyPropertiesSection from "@/components/NearbyPropertiesSection";
import { featuredProperties, propertyCategories, siteConfig } from "@/lib/content";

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
          alt="Hero"
          fill
          className="object-cover"
          priority
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(135deg, rgba(0,91,181,0.92) 0%, rgba(0,119,237,0.82) 100%)" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-3">
              Your <span style={{ color: "var(--yellow)" }}>Perfect Property</span> is Just a Click Away
            </h1>
            <p className="text-white/80 text-lg mb-8">Find Your Dream Community</p>
          </div>
          <SearchBar variant="hero" className="max-w-3xl" />
        </div>
      </section>

      {/* Categories */}
      <section className="py-10 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title text-center mb-8">
            Apartments, Independent Houses and More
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

      <PropertyCarousel title="Featured Properties" properties={featured} />
      <PropertyCarousel title="Best Choice" properties={best} />
      <PropertyCarousel title="Hot Selling Properties" properties={hot} />

      {/* Promo banner */}
      <section className="py-8 px-4">
        <div
          className="max-w-7xl mx-auto rounded-2xl p-8 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8"
          style={{ background: "linear-gradient(135deg, var(--purple-dark), var(--purple))" }}
        >
          <div className="text-white max-w-lg">
            <h2 className="text-2xl lg:text-3xl font-bold mb-3">
              Sell your property <span style={{ color: "var(--yellow)" }}>Faster</span> with{" "}
              <span style={{ color: "var(--yellow)" }}>{siteConfig.name}</span>
            </h2>
            <p className="text-white/70 text-sm mb-6">
              Reach thousands of verified buyers and renters across Chennai and Tamil Nadu.
            </p>
          </div>
          <div className="text-6xl">🏠</div>
        </div>
      </section>

      <PropertyCarousel title="Recent Properties" properties={recent} />

      {/* Value banners */}
      <section className="py-8 px-4 space-y-4 max-w-7xl mx-auto">
        <div
          className="rounded-xl p-6 text-center text-white font-semibold text-lg"
          style={{ background: "var(--purple)" }}
        >
          <span style={{ color: "var(--yellow)" }}>{siteConfig.name}</span> Delivers Genuine Seller & Buyer
        </div>
        <div
          className="rounded-xl p-6 text-center text-white font-semibold text-lg"
          style={{ background: "var(--purple-dark)" }}
        >
          Make Your Dream Come True With{" "}
          <span style={{ color: "var(--yellow)" }}>{siteConfig.name}</span>
        </div>
      </section>

      <NearbyPropertiesSection />
    </>
  );
}
