import Link from "next/link";
import { siteConfig, topAreas, navLinks } from "@/lib/content";

export default function Footer() {
  return (
    <footer style={{ background: "var(--footer-bg)" }} className="text-white">
      {/* Area links */}
      <div className="border-b border-white/10 py-10 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <h4 className="font-semibold mb-3 text-[var(--yellow)]">Top Residential Areas</h4>
            <div className="flex flex-wrap gap-2">
              {topAreas.residential.map((a) => (
                <Link
                  key={a}
                  href={`/properties?q=${encodeURIComponent(a)}`}
                  className="text-white/70 hover:text-white text-xs"
                >
                  {a}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-[var(--yellow)]">Top Commercial Areas</h4>
            <div className="flex flex-wrap gap-2">
              {topAreas.commercial.map((a) => (
                <Link
                  key={a}
                  href={`/properties?q=${encodeURIComponent(a)}`}
                  className="text-white/70 hover:text-white text-xs"
                >
                  {a}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-[var(--yellow)]">Other Residential Areas</h4>
            <div className="flex flex-wrap gap-2">
              {topAreas.other.map((a) => (
                <Link
                  key={a}
                  href={`/properties?q=${encodeURIComponent(a)}`}
                  className="text-white/70 hover:text-white text-xs"
                >
                  {a}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/logo.png" alt="" width={40} height={40} className="rounded-full" />
              <span className="font-bold text-lg">{siteConfig.name}</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              {siteConfig.description}
            </p>
            <div className="text-sm text-white/70 space-y-1">
              <p>📍 {siteConfig.address}</p>
              <p>📞 {siteConfig.phone}</p>
              <p>✉️ {siteConfig.email}</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
              <li><Link href="/contact" className="hover:text-white">Customer Support</Link></li>
              <li><Link href="/contact" className="hover:text-white">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">For Buyers</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/properties?intent=buy" className="hover:text-white">Buy Property</Link></li>
              <li><Link href="/properties?intent=rent" className="hover:text-white">Rent Property</Link></li>
              <li><Link href="/properties" className="hover:text-white">Browse Listings</Link></li>
            </ul>
            <h4 className="font-semibold mb-4 mt-6">For Sellers</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/contact" className="hover:text-white">Sell Property</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Keep in touch</h4>
            <div className="flex gap-3">
              {["facebook", "twitter", "instagram", "youtube"].map((s) => (
                <a
                  key={s}
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{ background: "var(--yellow)", color: "var(--purple-dark)" }}
                >
                  {s[0].toUpperCase()}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-xs text-white/50 text-center">
          © 2026 {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
