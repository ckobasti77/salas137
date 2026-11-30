"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HOTEL_DATA, type BookingCategory } from "@/data/salas137";

interface HotelSectionProps {
  onOpenBooking: (category?: BookingCategory) => void;
}

export function HotelSection({ onOpenBooking }: HotelSectionProps) {
  return (
    <section
      id="hotel"
      className="py-6 px-2 sm:px-4 lg:px-6 bg-[var(--bg-ground)]"
    >
      <div className="rounded-[2rem] lg:rounded-[2.5rem] bg-[var(--bg-surface)] border border-[var(--border-hairline)] py-20 lg:py-28">
        <div className="salas-wrap">
          {/* Head Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 pb-12 lg:pb-16 items-end">
            <div className="lg:col-span-6">
              <h2 className="font-display font-medium text-[clamp(2.1rem,4.3vw,3.5rem)] leading-[1.08] tracking-[-0.025em] text-[var(--ink-primary)] text-balance-heading">
                {HOTEL_DATA.heading}
              </h2>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-[1.0625rem] leading-[1.68] text-[var(--ink-secondary)]">
                {HOTEL_DATA.intro}
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking("hotel")}
                className="editorial-link editorial-link-persistent arrow-nudge font-semibold text-base text-[var(--accent-crimson)]"
              >
                <span>Pošaljite upit za smeštaj</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            data-rule-reveal
            aria-hidden="true"
            className="h-px w-full bg-[var(--border-hairline)]"
          />

          {/* 3-Column Rounded Room Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-8 pt-12 lg:pt-16">
            {HOTEL_DATA.rooms.map((room) => (
              <article
                key={room.id}
                data-panel-reveal
                className="group soft-panel bg-[var(--bg-ground)] border border-[var(--border-hairline)] p-5 sm:p-6 flex flex-col justify-between transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenBooking("hotel")}
                    aria-label={`Upit za: ${room.title}`}
                    data-media-reveal
                    className="photo-frame photo-frame-interactive block w-full aspect-[16/9] mb-6 cursor-pointer"
                  >
                    <Image
                      src={room.image}
                      alt={room.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 31vw"
                      className="object-cover object-top"
                    />
                  </button>

                  <div className="flex flex-col gap-2.5 pb-4 border-b border-[var(--border-hairline)]">
                    <h3 className="font-display text-2xl font-medium text-[var(--ink-primary)]">
                      {room.title}
                    </h3>
                    <p className="inline-flex w-fit items-center rounded-full bg-[var(--accent-crimson)]/10 px-3.5 py-1 text-[0.8125rem] font-semibold text-[var(--accent-crimson)] tabular-nums">
                      {room.count}
                    </p>
                  </div>

                  <p className="text-base leading-[1.65] text-[var(--ink-secondary)] mt-4">
                    {room.summary}
                  </p>

                  <ul className="mt-5 space-y-2 text-[0.9375rem] text-[var(--ink-muted)]">
                    {room.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[var(--accent-ochre)] mt-2 shrink-0"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-[var(--border-hairline)]">
                  <button
                    type="button"
                    onClick={() => onOpenBooking("hotel")}
                    className="editorial-link arrow-nudge text-[0.9375rem] font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-crimson)] transition-colors"
                  >
                    <span>Rezervišite smeštaj</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
