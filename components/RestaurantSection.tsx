"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, BookOpen } from "lucide-react";
import { RESTAURANT_DATA, type BookingCategory } from "@/data/salas137";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface RestaurantSectionProps {
  onOpenMenu: () => void;
  onOpenBooking: (category?: BookingCategory) => void;
}

export function RestaurantSection({
  onOpenMenu,
  onOpenBooking,
}: RestaurantSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils
          .toArray<HTMLElement>(".rest-parallax", sectionRef.current)
          .forEach((img) => {
            gsap.fromTo(
              img,
              { yPercent: -6, scale: 1.1 },
              {
                yPercent: 6,
                scale: 1.1,
                ease: "none",
                scrollTrigger: {
                  trigger: img.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="restoran"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[var(--bg-ground)]"
    >
      <div className="salas-wrap">
        <div
          data-rule-reveal
          aria-hidden="true"
          className="h-px w-full bg-[var(--border-hairline)] mb-16 lg:mb-20"
        />

        {/* Head Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 lg:pb-14">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display font-medium text-[clamp(2.1rem,4.3vw,3.5rem)] leading-[1.08] tracking-[-0.025em] text-[var(--ink-primary)] text-balance-heading">
              {RESTAURANT_DATA.heading}
            </h2>
            <p className="text-base sm:text-[1.0625rem] text-[var(--ink-muted)] tabular-nums">
              {RESTAURANT_DATA.capacities}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenMenu}
              className="btn-secondary arrow-nudge"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Otvorite kompletan jelovnik</span>
            </button>
          </div>
        </div>

        <div
          data-rule-reveal
          aria-hidden="true"
          className="h-px w-full bg-[var(--border-hairline)]"
        />

        {/* Editorial Menu & Rounded Photo Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-12 lg:pt-16 items-start">
          {/* Left 6 Columns: Curated Authentic Dishes + Rounded Kuver Philosophy */}
          <div className="lg:col-span-6 flex flex-col gap-10">
            <div
              data-panel-reveal
              className="soft-panel bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-7 sm:p-9"
            >
              <blockquote className="font-display italic text-[1.2rem] sm:text-[1.35rem] leading-[1.56] text-[var(--ink-primary)]">
                „{RESTAURANT_DATA.philosophyQuote}“
              </blockquote>
            </div>

            <div className="grid grid-cols-1 gap-10">
              {RESTAURANT_DATA.featuredGroups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-[0.875rem] font-semibold uppercase tracking-[0.09em] text-[var(--accent-crimson)] mb-4">
                    {group.title}
                  </h3>
                  <ul className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
                    {group.items.map((item) => (
                      <li key={item.name} className="py-4 space-y-1">
                        <p className="text-base sm:text-[1.0625rem] font-semibold text-[var(--ink-primary)]">
                          {item.name}
                        </p>
                        <p className="text-base leading-relaxed text-[var(--ink-muted)]">
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="button"
                onClick={onOpenMenu}
                className="editorial-link editorial-link-persistent arrow-nudge font-semibold text-base text-[var(--accent-crimson)]"
              >
                <span>Pogledajte svih 6 kategorija jelovnika</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onOpenBooking("restoran")}
                className="editorial-link editorial-link-persistent arrow-nudge font-semibold text-base text-[var(--ink-primary)]"
              >
                <span>Rezervišite sto za ručak ili večeru</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right 6 Columns: Authentic Culinary Photography with Curtain Reveals */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-6">
            <div data-media-reveal className="photo-frame aspect-[4/3] w-full">
              <Image
                src="/images/salas137/food-spread.jpg"
                alt="Domaći ajvar u zemljanoj posudi Salaš 137 sa pečenim crvenim paprikama"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="rest-parallax object-cover will-change-transform"
              />
            </div>

            <div data-media-reveal className="photo-frame aspect-[16/10] w-full">
              <Image
                src="/images/salas137/restoran-home.jpg"
                alt="Tradicionalno vojvođansko glavno jelo u zemljanoj posudi sa mladim krompirićima, kajmakom i rotkvicama"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="rest-parallax object-cover will-change-transform"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
