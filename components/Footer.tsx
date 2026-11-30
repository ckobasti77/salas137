"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, SITE_META, WORKING_HOURS } from "@/data/salas137";
import { scrollToSection } from "@/components/SmoothScrollProvider";

interface FooterProps {
  onOpenMenu: () => void;
}

export function Footer({ onOpenMenu }: FooterProps) {
  return (
    <footer className="dark-band bg-[var(--bg-nocturnal)] text-[var(--ink-on-dark)] rounded-t-[2.25rem] lg:rounded-t-[3rem] pt-16 lg:pt-24 pb-28 lg:pb-12">
      <div className="salas-wrap">
        {/* Top Structured Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[var(--border-on-dark)]">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <Image
                src="/images/salas137/logo-retina.png"
                alt="Pečat Salaš 137"
                width={52}
                height={62}
                className="w-12 h-auto brightness-0 invert opacity-95"
              />
              <div>
                <p className="font-display text-2xl font-medium text-[var(--ink-on-dark)]">
                  {SITE_META.name}
                </p>
                <p className="text-[0.9375rem] text-[var(--ink-on-dark-muted)]">
                  {SITE_META.tagline}
                </p>
              </div>
            </div>

            <p className="text-base leading-relaxed text-[var(--ink-on-dark-muted)] max-w-sm">
              {SITE_META.address}, {SITE_META.city}, {SITE_META.country}.{" "}
              {SITE_META.distanceNote}.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-lg font-medium text-[var(--ink-on-dark)]">
              Istražite Salaš
            </h2>
            <ul className="space-y-2.5 text-base">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className="editorial-link text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenMenu}
                  className="editorial-link text-[var(--accent-ochre-light)] hover:text-[var(--ink-on-dark)] transition-colors cursor-pointer"
                >
                  Jelovnik
                </button>
              </li>
            </ul>
          </div>

          {/* Working Hours Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-display text-lg font-medium text-[var(--ink-on-dark)]">
              Radno vreme
            </h2>
            <dl className="space-y-2 text-[0.9375rem]">
              {WORKING_HOURS.map((row) => (
                <div
                  key={row.days}
                  className="flex items-baseline justify-between gap-4 text-[var(--ink-on-dark-muted)]"
                >
                  <dt>{row.days}</dt>
                  <dd className="tabular-nums text-[var(--ink-on-dark)]">
                    {row.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Contact & Socials Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display text-lg font-medium text-[var(--ink-on-dark)]">
              Kontakt
            </h2>
            <div className="space-y-2 text-[0.9375rem] tabular-nums">
              <p>
                <a
                  href={SITE_META.primaryPhoneHref}
                  className="text-[var(--ink-on-dark)] hover:text-[var(--accent-ochre-light)] transition-colors font-medium"
                >
                  {SITE_META.primaryPhoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)] transition-colors"
                >
                  {SITE_META.email}
                </a>
              </p>
            </div>

            <ul className="pt-2 space-y-2 text-[0.9375rem]">
              {SITE_META.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)] transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Wide Monumental Wordmark — covered by text-reveal */}
        <div className="py-8 lg:py-10 border-b border-[var(--border-on-dark)] overflow-hidden">
          <p className="font-display font-medium text-[clamp(3.2rem,11.2vw,10.5rem)] leading-[0.92] tracking-[-0.035em] text-[var(--ink-on-dark)]/92 select-none">
            Salaš 137
          </p>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-[var(--ink-on-dark-muted)]">
          <p>
            © 2026 Salaš 137 · Čenej, Novi Sad. Sva prava zadržana.
          </p>
          <p>Fotografije i arhiva: salas137.rs</p>
        </div>
      </div>
    </footer>
  );
}
