"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, SITE_META, type BookingCategory } from "@/data/salas137";
import { scrollToSection } from "@/components/SmoothScrollProvider";

interface NavbarProps {
  onOpenBooking: (category?: BookingCategory) => void;
  onOpenMenu: () => void;
}

export function Navbar({ onOpenBooking, onOpenMenu }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      setShowMobileBar(y > window.innerHeight * 0.72);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      window.__salasLenis?.stop();
    } else {
      document.body.style.overflow = "";
      window.__salasLenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <header
        data-reveal="off"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[var(--bg-ground)]/95 backdrop-blur-md border-b border-[var(--border-hairline)] shadow-[0_8px_28px_-18px_rgba(28,23,19,0.22)] text-[var(--ink-primary)]"
            : "bg-[var(--bg-ground)]/95 border-b border-[var(--border-hairline)] text-[var(--ink-primary)]"
        }`}
      >
        <div className="salas-wrap flex items-center justify-between h-[76px] lg:h-[84px]">
          <a
            href="#vrh"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              if (window.__salasLenis) {
                window.__salasLenis.scrollTo(0, { duration: 1 });
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="flex items-center gap-3 group focus-visible:outline-offset-4"
            aria-label="Salaš 137 — povratak na vrh stranice"
          >
            <Image
              src="/images/salas137/logo-retina.png"
              alt="Pečat Salaš 137"
              width={44}
              height={52}
              priority
              className="w-10 h-auto lg:w-11 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl lg:text-[1.35rem] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
                Salaš 137
              </span>
              <span className="text-[0.8125rem] text-[var(--ink-muted)] mt-0.5 tracking-[0.01em]">
                Čenej · Novi Sad
              </span>
            </div>
          </a>

          <nav
            aria-label="Glavna navigacija"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="editorial-link text-[0.9375rem] font-medium text-[var(--ink-primary)] hover:text-[var(--accent-crimson)] transition-colors py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-5">
            <a
              href={SITE_META.primaryPhoneHref}
              className="editorial-link text-[0.9375rem] font-medium tabular-nums text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            >
              <Phone className="w-4 h-4 text-[var(--accent-crimson)]" aria-hidden="true" />
              <span>{SITE_META.primaryPhoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenBooking("restoran")}
              className="btn-primary !min-h-[44px] !py-2.5 !px-6 text-[0.9375rem]"
            >
              Rezervišite sto
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--border-hairline-strong)] bg-[var(--bg-surface)]/70 text-[var(--ink-primary)] cursor-pointer transition-colors hover:bg-[var(--bg-surface)]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Zatvori meni" : "Otvori meni"}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Full-screen Mobile Navigation */}
      <div
        id="mobile-navigation"
        data-reveal="off"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 lg:hidden bg-[var(--bg-ground)] transition-opacity duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="salas-wrap h-full flex flex-col justify-between pt-28 pb-10 overflow-y-auto">
          <nav aria-label="Mobilna navigacija" className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                tabIndex={mobileOpen ? 0 : -1}
                className="font-display text-3xl sm:text-4xl py-4 border-b border-[var(--border-hairline)] text-[var(--ink-primary)] flex items-center justify-between"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-5 h-5 text-[var(--ink-muted)]" aria-hidden="true" />
              </a>
            ))}
            <button
              type="button"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => {
                setMobileOpen(false);
                onOpenMenu();
              }}
              className="font-display text-3xl sm:text-4xl py-4 border-b border-[var(--border-hairline)] text-[var(--accent-crimson)] flex items-center justify-between text-left cursor-pointer"
            >
              <span>Jelovnik</span>
              <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </nav>

          <div className="pt-8 space-y-5">
            <div className="space-y-1 text-[var(--ink-secondary)]">
              <p className="font-medium text-[var(--ink-primary)]">
                {SITE_META.address}, {SITE_META.city}
              </p>
              <p className="text-[0.9375rem]">{SITE_META.arrivalNotice}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={SITE_META.primaryPhoneHref}
                tabIndex={mobileOpen ? 0 : -1}
                className="btn-secondary w-full tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {SITE_META.primaryPhoneDisplay}
              </a>
              <button
                type="button"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking("restoran");
                }}
                className="btn-primary w-full"
              >
                Rezervišite sto
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Rounded Mobile Sticky Action Bar */}
      <nav
        data-reveal="off"
        aria-label="Brze akcije"
        className={`fixed bottom-3 left-3 right-3 z-40 lg:hidden transition-all duration-300 ${
          showMobileBar && !mobileOpen
            ? "translate-y-0 opacity-100"
            : "translate-y-24 opacity-0 pointer-events-none"
        }`}
      >
        <div className="max-w-md mx-auto bg-[var(--bg-ground)]/95 backdrop-blur-md border border-[var(--border-hairline-strong)] rounded-full p-2 shadow-[0_14px_36px_-10px_rgba(28,23,19,0.28)] grid grid-cols-2 gap-2">
          <a
            href={SITE_META.primaryPhoneHref}
            className="btn-secondary !min-h-[44px] !py-2 !px-3 text-sm tabular-nums"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            Pozovite
          </a>
          <button
            type="button"
            onClick={() => onOpenBooking("restoran")}
            className="btn-primary !min-h-[44px] !py-2 !px-3 text-sm"
          >
            Rezervišite sto
          </button>
        </div>
      </nav>
    </>
  );
}
