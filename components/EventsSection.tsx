"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Check } from "lucide-react";
import { EVENTS_DATA, type BookingCategory } from "@/data/salas137";
import { revealTextElement, restoreWords } from "@/lib/textReveal";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface EventsSectionProps {
  onOpenBooking: (category?: BookingCategory) => void;
}

export function EventsSection({ onOpenBooking }: EventsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const activeCopyRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const chapters = EVENTS_DATA.chapters;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const stage = desktopStageRef.current;
          if (!stage) return;

          const st = ScrollTrigger.create({
            trigger: stage,
            start: "top top",
            end: () => `+=${window.innerHeight * 2.2}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                gsap.set(progressBarRef.current, { scaleX: self.progress });
              }
              const idx = Math.min(
                chapters.length - 1,
                Math.floor(self.progress * chapters.length)
              );
              setActiveIndex((prev) => (prev === idx ? prev : idx));
            },
          });

          triggerRef.current = st;

          return () => {
            triggerRef.current = null;
          };
        }
      );
    },
    { scope: sectionRef }
  );

  // Replay word-by-word text reveal (using shared lib/textReveal.ts) on every chapter switch
  useEffect(() => {
    const container = activeCopyRef.current;
    if (!container) return;

    const targets = Array.from(
      container.querySelectorAll<HTMLElement>("[data-chapter-copy]")
    );

    targets.forEach((el, idx) => {
      restoreWords(el);
      revealTextElement(el, { delayOffset: idx * 0.06, restoreAfter: true });
    });

    return () => {
      targets.forEach((el) => restoreWords(el));
    };
  }, [activeIndex]);

  const handleSelectChapter = (idx: number) => {
    setActiveIndex(idx);
    const st = triggerRef.current;
    if (st) {
      const targetProgress = (idx + 0.15) / chapters.length;
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      if (window.__salasLenis) {
        window.__salasLenis.scrollTo(targetScroll, { duration: 0.8 });
      } else {
        window.scrollTo({ top: targetScroll, behavior: "smooth" });
      }
    }
  };

  const activeChapter = chapters[activeIndex] ?? chapters[0];

  return (
    <section
      id="dogadjaji"
      ref={sectionRef}
      className="py-6 px-2 sm:px-4 lg:px-6 bg-[var(--bg-ground)]"
    >
      <div className="dark-band rounded-[2rem] lg:rounded-[2.5rem] bg-[var(--bg-nocturnal)] text-[var(--ink-on-dark)] overflow-hidden shadow-[0_28px_64px_-28px_rgba(20,16,13,0.5)]">
        {/* Desktop Pinned Editorial Showcase (>= 1024px) */}
        <div
          ref={desktopStageRef}
          className="hidden lg:flex min-h-[100svh] flex-col justify-center py-14 xl:py-16"
        >
          <div className="salas-wrap">
            {/* Header Row */}
            <div className="grid grid-cols-12 gap-8 items-end pb-8 border-b border-[var(--border-on-dark)]">
              <div className="col-span-7">
                <h2 className="font-display font-medium text-[clamp(2.2rem,3.8vw,3.35rem)] leading-[1.08] tracking-[-0.025em] text-[var(--ink-on-dark)] text-balance-heading">
                  {EVENTS_DATA.heading}
                </h2>
              </div>
              <div className="col-span-5">
                <p className="text-base leading-relaxed text-[var(--ink-on-dark-muted)]">
                  {EVENTS_DATA.intro}
                </p>
              </div>
            </div>

            {/* Scroll Progress Hairline */}
            <div className="relative h-0.5 w-full bg-[var(--border-on-dark)] rounded-full overflow-hidden mt-1">
              <div
                ref={progressBarRef}
                className="absolute inset-0 bg-[var(--accent-ochre-light)] origin-left scale-x-0 rounded-full"
                aria-hidden="true"
              />
            </div>

            {/* 12-Column Interactive Chapter Stage */}
            <div className="grid grid-cols-12 gap-10 pt-8 items-stretch">
              {/* Left 5 Columns: Rounded Chapter Selector + Replaying Word-by-Word Narrative */}
              <div className="col-span-5 flex flex-col justify-between gap-6">
                <div
                  role="tablist"
                  aria-label="Vrste događaja na Salašu 137"
                  className="flex flex-col gap-1.5"
                >
                  {chapters.map((chapter, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={chapter.id}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        onClick={() => handleSelectChapter(idx)}
                        className={`py-3.5 px-4 rounded-2xl text-left flex items-baseline justify-between gap-4 transition-all duration-300 cursor-pointer border ${
                          isActive
                            ? "bg-[var(--bg-nocturnal-elevated)] border-[var(--border-on-dark-strong)] text-[var(--ink-on-dark)]"
                            : "bg-transparent border-transparent text-[var(--ink-on-dark-muted)]/70 hover:bg-[var(--bg-nocturnal-elevated)]/50 hover:text-[var(--ink-on-dark)]"
                        }`}
                      >
                        <span className="font-display text-xl font-medium">
                          {chapter.title}
                        </span>
                        <span
                          className={`text-sm tabular-nums shrink-0 ${
                            isActive
                              ? "text-[var(--accent-ochre-light)]"
                              : "text-[var(--ink-on-dark-muted)]/60"
                          }`}
                        >
                          {chapter.capacity}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Opted out of global once-observer because this panel replays word-by-word on every chapter switch */}
                <div
                  ref={activeCopyRef}
                  data-reveal="off"
                  className="space-y-4 px-1"
                >
                  <p
                    key={`lead-${activeChapter.id}`}
                    data-chapter-copy
                    className="text-[1.0625rem] leading-[1.65] text-[#e6ddd0]"
                  >
                    {activeChapter.lead}
                  </p>

                  <ul className="space-y-2 text-[0.9375rem] text-[var(--ink-on-dark-muted)]">
                    {activeChapter.highlights.map((item) => (
                      <li
                        key={`${activeChapter.id}-${item}`}
                        className="flex items-start gap-2.5"
                      >
                        <Check
                          className="w-4 h-4 text-[var(--accent-ochre-light)] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span data-chapter-copy>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenBooking("dogadjaj")}
                      className="btn-primary arrow-nudge"
                    >
                      <span>Zatražite ponudu za događaj</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right 7 Columns: Rounded Crossfading Photograph Stage */}
              <div className="col-span-7 relative min-h-[420px] max-h-[540px] photo-frame !rounded-3xl bg-[var(--bg-nocturnal-elevated)]">
                {chapters.map((chapter, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={chapter.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isActive
                          ? "opacity-100 scale-100 z-10"
                          : "opacity-0 scale-[1.05] z-0 pointer-events-none"
                      }`}
                    >
                      <Image
                        src={chapter.image}
                        alt={chapter.alt}
                        fill
                        sizes="56vw"
                        className={`object-cover ${
                          chapter.id === "manifestacije"
                            ? "object-[center_28%]"
                            : "object-center"
                        }`}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Tablet & Mobile Clean Vertical Rounded Layout (< 1024px) */}
        <div className="lg:hidden py-16 sm:py-20">
          <div className="salas-wrap space-y-12">
            <div className="space-y-4 pb-8 border-b border-[var(--border-on-dark)]">
              <h2 className="font-display font-medium text-[clamp(2rem,6vw,2.75rem)] leading-[1.1] tracking-[-0.02em] text-[var(--ink-on-dark)] text-balance-heading">
                {EVENTS_DATA.heading}
              </h2>
              <p className="text-base leading-relaxed text-[var(--ink-on-dark-muted)]">
                {EVENTS_DATA.intro}
              </p>
            </div>

            <div className="space-y-10">
              {chapters.map((chapter) => (
                <article
                  key={chapter.id}
                  data-panel-reveal
                  className="rounded-3xl bg-[var(--bg-nocturnal-elevated)] border border-[var(--border-on-dark)] p-5 sm:p-6 space-y-5"
                >
                  <div
                    data-media-reveal
                    className="photo-frame aspect-[4/3] w-full bg-[var(--bg-nocturnal)]"
                  >
                    <Image
                      src={chapter.image}
                      alt={chapter.alt}
                      fill
                      sizes="100vw"
                      className={`object-cover ${
                        chapter.id === "manifestacije"
                          ? "object-[center_28%]"
                          : "object-center"
                      }`}
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <h3 className="font-display text-2xl font-medium text-[var(--ink-on-dark)]">
                      {chapter.title}
                    </h3>
                    <p className="inline-flex w-fit rounded-full bg-[var(--accent-ochre-light)]/15 px-3.5 py-1 text-sm text-[var(--accent-ochre-light)] tabular-nums">
                      {chapter.capacity}
                    </p>
                  </div>

                  <p className="text-base leading-[1.68] text-[#e6ddd0]">
                    {chapter.lead}
                  </p>

                  <ul className="space-y-2 text-[0.9375rem] text-[var(--ink-on-dark-muted)]">
                    {chapter.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[var(--accent-ochre-light)] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onOpenBooking("dogadjaj")}
              className="btn-primary arrow-nudge w-full sm:w-auto"
            >
              <span>Zatražite ponudu za događaj</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
