"use client";

import { useState, useEffect, useRef } from "react";
import { X, ArrowRight, Leaf } from "lucide-react";
import {
  FULL_MENU_CATEGORIES,
  SITE_META,
  type BookingCategory,
} from "@/data/salas137";

interface MenuDrawerProps {
  open: boolean;
  onClose: () => void;
  onReserveTable: (category?: BookingCategory) => void;
}

export function MenuDrawer({
  open,
  onClose,
  onReserveTable,
}: MenuDrawerProps) {
  const [activeCategoryId, setActiveCategoryId] = useState(
    FULL_MENU_CATEGORIES[0].id
  );
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";
    window.__salasLenis?.stop();
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.__salasLenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const activeCategory =
    FULL_MENU_CATEGORIES.find((cat) => cat.id === activeCategoryId) ??
    FULL_MENU_CATEGORIES[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Jelovnik Salaša 137"
      aria-hidden={!open}
      data-reveal="off"
      className={`fixed inset-0 z-[70] transition-opacity duration-300 ${
        open
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#14100d]/65 backdrop-blur-xs"
        aria-hidden="true"
      />

      {/* Rounded Slide-over Editorial Panel */}
      <div
        data-lenis-prevent
        className={`absolute top-0 right-0 bottom-0 w-full max-w-2xl bg-[var(--bg-ground)] text-[var(--ink-primary)] sm:rounded-l-[2rem] border-l border-[var(--border-hairline-strong)] shadow-[-24px_0_60px_-20px_rgba(20,16,13,0.35)] overflow-hidden flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="px-6 sm:px-10 py-6 border-b border-[var(--border-hairline)] flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[var(--ink-primary)]">
              Jelovnik Salaša 137
            </h2>
            <p className="text-[0.9375rem] text-[var(--ink-muted)] mt-1">
              Tradicionalna vojvođanska kuhinja — sveže pripremljeno, bez zamrzavanja.
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            tabIndex={open ? 0 : -1}
            aria-label="Zatvori jelovnik"
            className="inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-full border border-[var(--border-hairline-strong)] hover:bg-[var(--ink-primary)] hover:text-[var(--ink-on-dark)] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Category Pill Tabs */}
        <div
          role="tablist"
          aria-label="Kategorije jelovnika"
          className="px-6 sm:px-10 py-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-wrap gap-2"
        >
          {FULL_MENU_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                tabIndex={open ? 0 : -1}
                onClick={() => setActiveCategoryId(category.id)}
                className={`px-4 py-2 rounded-full text-[0.9375rem] font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                  isSelected
                    ? "bg-[var(--ink-primary)] text-[var(--ink-on-dark)] border-[var(--ink-primary)]"
                    : "bg-[var(--bg-ground)]/70 text-[var(--ink-secondary)] border-[var(--border-hairline)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                }`}
              >
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Scrollable Dish List */}
        <div
          role="tabpanel"
          className="flex-1 overflow-y-auto px-6 sm:px-10 py-8 space-y-6"
        >
          <div>
            <h3 className="font-display text-2xl font-medium text-[var(--ink-primary)]">
              {activeCategory.title}
            </h3>
            <p className="text-base text-[var(--ink-muted)] mt-1">
              {activeCategory.subtitle}
            </p>
          </div>

          <ul className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
            {activeCategory.dishes.map((dish) => (
              <li
                key={dish.name}
                className="py-4 flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-base sm:text-[1.0625rem] font-semibold text-[var(--ink-primary)]">
                    {dish.name}
                  </p>
                  {dish.detail && (
                    <p className="text-[0.9375rem] leading-relaxed text-[var(--ink-muted)]">
                      {dish.detail}
                    </p>
                  )}
                </div>

                {dish.fasting && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3b5a3a]/10 text-[0.8125rem] font-medium text-[#2f4b2e] shrink-0">
                    <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
                    Posno
                  </span>
                )}
              </li>
            ))}
          </ul>

          <p className="text-[0.9375rem] text-[var(--ink-muted)] leading-relaxed pt-2">
            Sezonska ponuda i dnevna jela mogu se dopuniti u skladu sa svežim
            namirnicama sa čenejskih imanja. {SITE_META.arrivalNotice}
          </p>
        </div>

        {/* Drawer Footer */}
        <div className="px-6 sm:px-10 py-5 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[0.9375rem] text-[var(--ink-secondary)]">
            Rezervacije:{" "}
            <a
              href={SITE_META.primaryPhoneHref}
              tabIndex={open ? 0 : -1}
              className="font-semibold tabular-nums text-[var(--ink-primary)] underline underline-offset-4"
            >
              {SITE_META.primaryPhoneDisplay}
            </a>
          </p>

          <button
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={() => {
              onClose();
              onReserveTable("restoran");
            }}
            className="btn-primary arrow-nudge w-full sm:w-auto"
          >
            <span>Rezervišite sto</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
