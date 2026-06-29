"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/content";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", interest: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen py-10 px-4" style={{ background: "var(--bg-page)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="section-label mb-3">Talk to Us</p>
          <h1 className="text-3xl font-bold">Get in Touch</h1>
          <p className="text-[var(--text-muted)] mt-2 max-w-lg mx-auto">
            Planning a new home or renovation? Contact Agam Builders — we respond within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="card-white p-8">
            {submitted ? (
              <div className="text-center py-12">
                <p className="text-4xl mb-4">✅</p>
                <h3 className="font-bold text-lg text-[var(--purple)] mb-2">Message Received!</h3>
                <button onClick={() => setSubmitted(false)} className="btn-yellow mt-4">Send Another</button>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                className="space-y-4"
              >
                <input type="text" placeholder="Full Name *" required className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <div className="grid grid-cols-2 gap-4">
                  <input type="tel" placeholder="Phone *" required className="input-field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  <input type="email" placeholder="Email" className="input-field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                </div>
                <select className="select-field w-full" value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })}>
                  <option value="">I&apos;m Looking For</option>
                  <option value="residential">Residential Construction</option>
                  <option value="interior">Interior Design</option>
                  <option value="architecture">Architecture & Planning</option>
                  <option value="commercial">Commercial Project</option>
                  <option value="renovation">Renovation / Remodeling</option>
                  <option value="buy">Buy Property</option>
                  <option value="rent">Rent Property</option>
                </select>
                <textarea rows={4} placeholder="Message" className="input-field resize-none" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                <button type="submit" className="btn-yellow w-full">Send Enquiry</button>
              </form>
            )}
          </div>

          <div className="space-y-4">
            {[
              { icon: "📍", label: "Address", value: siteConfig.address },
              { icon: "📞", label: "Phone", value: siteConfig.phone, link: `tel:${siteConfig.phone}` },
              { icon: "✉️", label: "Email", value: siteConfig.email, link: `mailto:${siteConfig.email}` },
            ].map((item) => (
              <div key={item.label} className="card-white p-5 flex gap-4">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p className="text-xs text-[var(--text-muted)]">{item.label}</p>
                  {item.link ? (
                    <a href={item.link} className="font-medium text-sm hover:text-[var(--purple)]">{item.value}</a>
                  ) : (
                    <p className="font-medium text-sm">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
            <a
              href={`https://wa.me/${siteConfig.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="card-white p-5 flex items-center gap-3 font-semibold text-[#25d366]"
            >
              💬 Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
