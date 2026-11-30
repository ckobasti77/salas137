"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Phone, MapPin, Award } from "lucide-react";
import { SITE_META, STORY_COPY, WORKING_HOURS } from "@/data/salas137";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function VisitStorySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils
          .toArray<HTMLElement>(".parallax-img", sectionRef.current)
          .forEach((img) => {
            gsap.fromTo(
              img,
              { yPercent: -6, scale: 1.12 },
              {
                yPercent: 6,
                scale: 1.12,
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
      id="prica"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[var(--bg-ground)]"
    >
      <div className="salas-wrap">
        {/* Display-Type Location Moment */}
        <div className="pb-12 lg:pb-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[var(--ink-secondary)] mb-3">
                Posetite nas na Čeneju
              </h2>
              <p className="font-display font-medium text-[clamp(2.35rem,5.8vw,4.9rem)] leading-[1.03] tracking-[-0.03em] text-[var(--ink-primary)]">
                <a
                  href={SITE_META.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link hover:text-[var(--accent-crimson)] transition-colors"
                >
                  <span>{SITE_META.address}, Čenej</span>
                  <ArrowUpRight
                    className="w-8 h-8 sm:w-11 sm:h-11 shrink-0 text-[var(--accent-crimson)]"
                    aria-hidden="true"
                  />
                </a>
              </p>
            </div>
            <p className="text-base sm:text-lg text-[var(--ink-muted)] max-w-sm lg:text-right">
              {SITE_META.distanceNote}
            </p>
          </div>
        </div>

        <div
          data-rule-reveal
          aria-hidden="true"
          className="h-px w-full bg-[var(--border-hairline)]"
        />

        {/* 6/6 Asymmetric Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 lg:pt-16 items-start">
          {/* Left Column: Authentic Story + Rounded Warm Linen Visit Panel */}
          <div className="lg:col-span-6 flex flex-col gap-10">
            <div className="space-y-5">
              <h3 className="font-display text-3xl sm:text-[2.15rem] leading-[1.18] tracking-[-0.02em] text-[var(--ink-primary)] text-balance-heading">
                {STORY_COPY.heading}
              </h3>
              {STORY_COPY.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[1.0625rem] leading-[1.7] text-[var(--ink-secondary)] max-w-[62ch]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Rounded Warm Linen Visit & Hours Panel */}
            <div
              data-panel-reveal
              className="soft-panel bg-[var(--bg-surface)] p-7 sm:p-10 border border-[var(--border-hairline)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-display text-xl font-medium text-[var(--ink-primary)]">
                    Radno vreme
                  </h4>
                  <dl className="space-y-2.5 text-base">
                    {WORKING_HOURS.map((row) => (
                      <div
                        key={row.days}
                        className="flex items-baseline justify-between gap-4 pb-2 border-b border-[var(--border-hairline)] last:border-b-0 last:pb-0"
                      >
                        <dt className="text-[var(--ink-secondary)]">
                          {row.days}
                        </dt>
                        <dd
                          className={`tabular-nums font-medium ${
                            row.closed
                              ? "text-[var(--accent-crimson)]"
                              : "text-[var(--ink-primary)]"
                          }`}
                        >
                          {row.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h4 className="font-display text-xl font-medium text-[var(--ink-primary)]">
                      Najava dolaska
                    </h4>
                    <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                      {SITE_META.arrivalNotice}
                    </p>
                    <p className="pt-1">
                      <a
                        href={SITE_META.primaryPhoneHref}
                        className="editorial-link text-xl font-display font-semibold tabular-nums text-[var(--accent-crimson)]"
                      >
                        <Phone className="w-4 h-4" aria-hidden="true" />
                        <span>{SITE_META.primaryPhoneDisplay}</span>
                      </a>
                    </p>
                  </div>

                  <div className="pt-4">
                    <a
                      href={SITE_META.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary w-full sm:w-auto !min-h-[44px] !py-2.5 !px-5 text-[0.9375rem]"
                    >
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                      <span>Otvori mapu puta</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[var(--border-hairline)] flex items-start gap-3 text-[0.9375rem] text-[var(--ink-secondary)]">
                <Award
                  className="w-5 h-5 text-[var(--accent-ochre)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p>{STORY_COPY.tripAdvisor}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Rounded Editorial Photography Pair with Curtain Reveals */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-6">
            <div data-media-reveal className="photo-frame aspect-[16/10] w-full">
              <Image
                src="/images/salas137/aerial.jpg"
                alt="Pogled iz vazduha na imanje Salaš 137 i čenejsku ravnicu"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="parallax-img object-cover will-change-transform"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
              <div
                data-media-reveal
                className="photo-frame sm:col-span-7 aspect-[4/3]"
              >
                <Image
                  src="/images/salas137/dvoriste.jpg"
                  alt="Zeleno dvorište Salaša 137 pod krošnjama sa ležaljkama i lampicama"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 58vw, 28vw"
                  className="parallax-img object-cover will-change-transform"
                />
              </div>
              <div
                data-media-reveal
                className="photo-frame sm:col-span-5 aspect-[4/3] sm:aspect-auto sm:h-full"
              >
                <Image
                  src="/images/salas137/tradicija.jpg"
                  alt="Tradicionalni detalji i bašta Salaša 137"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 20vw"
                  className="parallax-img object-cover will-change-transform"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
