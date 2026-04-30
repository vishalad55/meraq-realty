"use client";

import Link from "next/link";
import { siteConfig } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="font-serif text-3xl font-semibold tracking-[0.15em] text-off-white mb-4">
              {siteConfig.name}
            </h3>
            <p className="text-sm text-off-white/50 leading-relaxed">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">Navigate</h4>
            <div className="flex flex-col gap-3">
              {[
                { href: "/", label: "Home" },
                { href: "/properties", label: "Properties" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-off-white/60 hover:text-gold transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">Property Types</h4>
            <div className="flex flex-col gap-3">
              {["Residential", "Commercial", "Land", "Warehousing"].map((type) => (
                <Link
                  key={type}
                  href={`/properties?type=${type.toLowerCase()}`}
                  className="text-sm text-off-white/60 hover:text-gold transition-colors"
                >
                  {type}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact + Socials */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">Get in Touch</h4>
            <div className="flex flex-col gap-3 text-sm text-off-white/60">
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-gold transition-colors">
                {siteConfig.contact.email}
              </a>
              <a href={`tel:${siteConfig.contact.phone}`} className="hover:text-gold transition-colors">
                {siteConfig.contact.phone}
              </a>
              <p className="text-off-white/40 text-xs mt-2 leading-relaxed">
                {siteConfig.contact.address}
              </p>
            </div>
            <div className="flex gap-4 mt-6">
              {Object.entries(siteConfig.social).map(([platform, url]) => (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-wider text-off-white/40 hover:text-gold transition-colors"
                >
                  {platform.slice(0, 2).toUpperCase()}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-off-white/30">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-off-white/20">
            Mandate Property Consultants
          </p>
        </div>
      </div>
    </footer>
  );
}
