"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowDown, BookOpen } from "lucide-react";
import { SITE_META, type BookingCategory } from "@/data/salas137";
import { scrollToSection } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface HeroSectionProps {
  onOpenBooking: (category?: BookingCategory) => void;
  onOpenMenu: () => void;
}

export function HeroSection({ onOpenBooking, onOpenMenu }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Non-text hero choreography (text-reveal owns all headline/copy word reveals)
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        tl.fromTo(
          ".hero-photo",
          { scale: 1.12 },
          { scale: 1.02, duration: 1.4, ease: "power2.out" },
          0
        )
          .fromTo(
            ".hero-rule",
            { scaleX: 0, transformOrigin: "left center" },
            { scaleX: 1, duration: 0.9, ease: "power3.inOut", clearProps: "transform" },
            0.25
          )
          .fromTo(
            ".hero-action-btn",
            { y: 18, scale: 0.96 },
            {
              y: 0,
              scale: 1,
              duration: 0.75,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform",
            },
            0.35
          );

        // Ambient scrubbed depth on hero photograph as user scrolls down
        gsap.to(".hero-photo", {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="vrh"
      ref={containerRef}
      className="pt-[76px] lg:pt-[84px] pb-4 px-2 sm:px-4 lg:px-6 bg-[var(--bg-ground)]"
    >
      <div className="relative min-h-[calc(100svh-92px)] lg:min-h-[calc(100svh-104px)] rounded-[1.75rem] lg:rounded-[2.25rem] flex flex-col justify-between bg-[var(--bg-nocturnal)] text-[var(--ink-on-dark)] overflow-hidden shadow-[0_28px_64px_-28px_rgba(20,16,13,0.45)]">
        {/* Full-bleed authentic Salaš 137 porch & dining photograph */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Image
            src="/images/salas137/hero-dining.jpg"
            alt="Autentični trem i trpezarija Salaša 137 na Čeneju sa drvenim klupama, dunjama i keramičkim tanjirima"
            fill
            priority
            sizes="100vw"
            className="hero-photo object-cover object-[center_42%] will-change-transform"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#14100d]/92 via-[#14100d]/52 to-[#14100d]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#14100d]/80 via-[#14100d]/30 to-transparent"
          />
        </div>

        {/* Top breathing bar inside rounded hero */}
        <div className="relative z-10 salas-wrap pt-7 lg:pt-10 flex flex-wrap items-center justify-between gap-3 text-sm text-[#e8dfd0]">
          <p className="tracking-[0.02em]">
            {SITE_META.address}, Čenej · 10 km od Novog Sada
          </p>
          <p className="hidden sm:block tabular-nums">
            Uto–Čet i Ned 08–20h · Pet–Sub 08–23h
          </p>
        </div>

        {/* Main Editorial Statement — covered word-by-word by TextRevealGlobal */}
        <div className="relative z-10 salas-wrap py-10 lg:py-14 mt-auto">
          <div className="max-w-4xl">
            <h1 className="font-display font-medium text-[clamp(2.65rem,6.2vw,5.25rem)] leading-[1.04] tracking-[-0.03em] text-balance-heading text-[var(--ink-on-dark)]">
              Salaš 137 —{" "}
              <span className="block italic font-normal text-[#f2dfbc]">
                Vaš susret sa tradicijom
              </span>
            </h1>

            <div
              aria-hidden="true"
              className="hero-rule h-px w-full max-w-2xl bg-[var(--border-on-dark-strong)] my-7 lg:my-8"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-end">
              <p className="lg:col-span-6 text-lg sm:text-[1.1875rem] leading-[1.6] text-[#f0e8da] max-w-[54ch]">
                Domaća vojvođanska kuhinja bez zamrzavanja, trinaest soba u{" "}
                <span className="italic">Alt Deutsche</span> stilu, dvadeset
                konja Konjičkog kluba „Viking“ i tamburaši pod čenejskim nebom.
              </p>

              <div className="lg:col-span-6 flex flex-col sm:flex-row lg:justify-end gap-3.5">
                <button
                  type="button"
                  onClick={() => onOpenBooking("restoran")}
                  className="hero-action-btn btn-primary arrow-nudge w-full sm:w-auto"
                >
                  <span>Rezervišite sto</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenMenu}
                  className="hero-action-btn btn-on-dark w-full sm:w-auto"
                >
                  <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Pogledajte jelovnik</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Grounded Utility Strip */}
        <div className="relative z-10 border-t border-[var(--border-on-dark)] bg-[#14100d]/78">
          <div className="salas-wrap py-4 flex flex-wrap items-center justify-between gap-4 text-[0.9375rem] text-[#f0e8da]">
            <p>{SITE_META.arrivalNotice}</p>

            <button
              type="button"
              onClick={() => scrollToSection("#prica")}
              className="editorial-link text-[#f2dfbc] font-medium cursor-pointer"
            >
              <span>Istražite imanje</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
