import Link from "next/link";
import { aboutContent, heroStats, whyUs } from "@/lib/content";

export default function AboutPage() {
  return (
    <div className="min-h-screen py-10 px-4" style={{ background: "var(--bg-page)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <p className="section-label mb-3">Who We Are</p>
            <h1 className="text-3xl font-bold mb-6 text-[var(--text-dark)]">
              {aboutContent.headline}
            </h1>
            <p className="text-[var(--text-muted)] leading-relaxed mb-6">{aboutContent.story}</p>
            <p className="text-[var(--text-muted)] leading-relaxed mb-8">{aboutContent.mission}</p>
            <Link href="/contact" className="btn-yellow">Get in Touch</Link>
          </div>
          <div className="flex justify-center">
            <img src="/logo.png" alt="" width={200} height={200} className="rounded-full" />
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {heroStats.map((stat) => (
            <div key={stat.label} className="card-white p-6 text-center">
              <p className="text-3xl font-bold text-[var(--purple)] mb-1">{stat.value}</p>
              <p className="text-sm text-[var(--text-muted)]">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {whyUs.map((item) => (
            <div key={item.title} className="card-white p-6">
              <h4 className="font-semibold mb-2">{item.title}</h4>
              <p className="text-sm text-[var(--text-muted)]">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {aboutContent.team.map((member) => (
            <div key={member.name} className="card-white p-6 text-center">
              <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center font-bold text-white" style={{ background: "var(--purple)" }}>
                {member.initials}
              </div>
              <h4 className="font-semibold text-sm">{member.name}</h4>
              <p className="text-xs text-[var(--text-muted)]">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
