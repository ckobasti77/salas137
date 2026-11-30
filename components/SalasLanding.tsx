"use client";

import { useState, useCallback } from "react";
import {
  SmoothScrollProvider,
  scrollToSection,
} from "@/components/SmoothScrollProvider";
import { TextRevealGlobal } from "@/components/TextRevealGlobal";
import { VisualRevealGlobal } from "@/components/VisualRevealGlobal";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { VisitStorySection } from "@/components/VisitStorySection";
import { RestaurantSection } from "@/components/RestaurantSection";
import { HotelSection } from "@/components/HotelSection";
import { ActivitiesSection } from "@/components/ActivitiesSection";
import { EventsSection } from "@/components/EventsSection";
import { BookingSection } from "@/components/BookingSection";
import { Footer } from "@/components/Footer";
import { MenuDrawer } from "@/components/MenuDrawer";
import type { BookingCategory } from "@/data/salas137";

export function SalasLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingCategory, setBookingCategory] =
    useState<BookingCategory>("restoran");

  const handleOpenBooking = useCallback((category?: BookingCategory) => {
    if (category) {
      setBookingCategory(category);
    }
    scrollToSection("#rezervacija");
  }, []);

  const handleOpenMenu = useCallback(() => {
    setMenuOpen(true);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  return (
    <SmoothScrollProvider>
      <Navbar
        onOpenBooking={handleOpenBooking}
        onOpenMenu={handleOpenMenu}
      />

      <main id="sadrzaj" className="flex-1">
        <HeroSection
          onOpenBooking={handleOpenBooking}
          onOpenMenu={handleOpenMenu}
        />
        <VisitStorySection />
        <RestaurantSection
          onOpenMenu={handleOpenMenu}
          onOpenBooking={handleOpenBooking}
        />
        <HotelSection onOpenBooking={handleOpenBooking} />
        <ActivitiesSection onOpenBooking={handleOpenBooking} />
        <EventsSection onOpenBooking={handleOpenBooking} />
        <BookingSection
          selectedCategory={bookingCategory}
          onCategoryChange={setBookingCategory}
        />
      </main>

      <Footer onOpenMenu={handleOpenMenu} />

      <MenuDrawer
        open={menuOpen}
        onClose={handleCloseMenu}
        onReserveTable={handleOpenBooking}
      />

      <TextRevealGlobal />
      <VisualRevealGlobal />
    </SmoothScrollProvider>
  );
}
