"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Compass,
  Trees,
  Target,
  Wine,
  Zap,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { ACTIVITIES_DATA, type BookingCategory } from "@/data/salas137";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AMENITY_ICONS = [Sparkles, Compass, Trees, Target, Wine, Zap];

interface ActivitiesSectionProps {
  onOpenBooking: (category?: BookingCategory) => void;
}

export function ActivitiesSection({ onOpenBooking }: ActivitiesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".bleed-horse-img",
          { scale: 1.14, yPercent: -5 },
          {
            scale: 1.02,
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: ".bleed-horse-frame",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="sadrzaji"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[var(--bg-ground)]"
    >
      <div className="salas-wrap space-y-16 lg:space-y-20">
        {/* Rounded Wide Panoramic Horse Showcase with Curtain Reveal */}
        <div
          data-media-reveal
          className="bleed-horse-frame photo-frame !rounded-[1.75rem] lg:!rounded-[2.25rem] w-full h-[50vh] min-h-[340px] max-h-[580px]"
        >
          <Image
            src="/images/salas137/jahanje-hero.jpg"
            alt="Konj u galopu u ograđenom padoku Konjičkog kluba Viking na Salašu 137"
            fill
            sizes="100vw"
            className="bleed-horse-img object-cover object-[72%_center] lg:object-center will-change-transform"
          />
        </div>

        {/* Content Block Below Panorama */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left 5 Columns: KK Viking Story & Dual Estate Photos */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display font-medium text-[clamp(2.1rem,4.1vw,3.3rem)] leading-[1.08] tracking-[-0.025em] text-[var(--ink-primary)] text-balance-heading">
                {ACTIVITIES_DATA.heading}
              </h2>
              <p className="text-[1.0625rem] leading-[1.7] text-[var(--ink-secondary)]">
                {ACTIVITIES_DATA.vikingStory}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div data-media-reveal className="photo-frame aspect-[4/3]">
                <Image
                  src="/images/salas137/skola-jahanja.jpg"
                  alt="Škola jahanja u okviru Konjičkog kluba Viking"
                  fill
                  sizes="(max-width: 1024px) 48vw, 20vw"
                  className="object-cover"
                />
              </div>
              <div data-media-reveal className="photo-frame aspect-[4/3]">
                <Image
                  src="/images/salas137/rekreacija-1.jpg"
                  alt="Rekreacija, sportski tereni i priroda na imanju Salaš 137"
                  fill
                  sizes="(max-width: 1024px) 48vw, 20vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Rounded Editorial Amenities List */}
          <div className="lg:col-span-7">
            <ul className="space-y-3">
              {ACTIVITIES_DATA.amenities.map((amenity, index) => {
                const Icon = AMENITY_ICONS[index % AMENITY_ICONS.length];
                return (
                  <li
                    key={amenity.title}
                    data-panel-reveal
                    className="rounded-2xl bg-[var(--bg-surface)]/75 hover:bg-[var(--bg-surface)] border border-[var(--border-hairline)] p-5 sm:p-6 flex items-start gap-4 sm:gap-5 transition-colors duration-300"
                  >
                    <div className="w-11 h-11 rounded-2xl shrink-0 border border-[var(--border-hairline)] bg-[var(--bg-ground)] flex items-center justify-center text-[var(--accent-crimson)] mt-0.5">
                      <Icon
                        className="w-[18px] h-[18px]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-xl sm:text-[1.3rem] font-medium text-[var(--ink-primary)]">
                        {amenity.title}
                      </h3>
                      <p className="text-base leading-relaxed text-[var(--ink-muted)]">
                        {amenity.note}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="pt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[0.9375rem] text-[var(--ink-muted)]">
                Individualni dolasci, porodični vikendi i organizovane grupe.
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking("dogadjaj")}
                className="editorial-link editorial-link-persistent arrow-nudge font-semibold text-base text-[var(--accent-crimson)]"
              >
                <span>Zakažite aktivnost ili grupni dolazak</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
