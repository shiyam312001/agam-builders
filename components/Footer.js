import Link from "next/link";
import { siteConfig, topAreas, services } from "@/lib/content";

export default function Footer() {
  return (
    <footer style={{ background: "var(--footer-bg)" }} className="text-white">
      <div className="border-b border-white/10 py-10 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <h4 className="font-semibold mb-3 text-[var(--gold)]">Service Areas</h4>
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
            <h4 className="font-semibold mb-3 text-[var(--gold)]">Commercial Areas</h4>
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
            <h4 className="font-semibold mb-3 text-[var(--gold)]">Nearby Towns</h4>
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
              <img src="/logo.png" alt="Agam Builders" width={40} height={40} className="rounded-full" />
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
              <li><Link href="/about#services" className="hover:text-white">Our Services</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
              <li><Link href="/properties" className="hover:text-white">Projects</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {services.slice(0, 6).map((s) => (
                <li key={s}>
                  <Link href="/contact" className="hover:text-white">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Get in Touch</h4>
            <p className="text-sm text-white/70 mb-4">
              Call us for a free consultation and quote for your dream home project.
            </p>
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-[#25d366] text-sm"
            >
              💬 WhatsApp — 7010223430
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-xs text-white/50 text-center">
          © 2026 {siteConfig.name}. All rights reserved. Palacode, Dharmapuri – 636808
        </div>
      </div>
    </footer>
  );
}
