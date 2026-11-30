"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { SITE_META, type BookingCategory } from "@/data/salas137";

interface BookingSectionProps {
  selectedCategory: BookingCategory;
  onCategoryChange: (category: BookingCategory) => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
  guests?: string;
}

const CATEGORY_OPTIONS: { id: BookingCategory; label: string }[] = [
  { id: "restoran", label: "Sto u restoranu" },
  { id: "hotel", label: "Smeštaj u hotelu" },
  { id: "dogadjaj", label: "Venčanje ili događaj" },
];

export function BookingSection({
  selectedCategory,
  onCategoryChange,
}: BookingSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Molimo unesite Vaše ime i prezime.";
    }
    if (phone.trim().length < 6) {
      next.phone = "Unesite broj telefona kako bismo potvrdili rezervaciju.";
    }
    if (date.trim().length < 3) {
      next.date = "Unesite željeni datum dolaska (npr. 15. maj u 14h).";
    }
    if (guests.trim().length < 1) {
      next.guests = "Navedite okvirni broj osoba.";
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setName("");
    setPhone("");
    setEmail("");
    setDate("");
    setGuests("");
    setNote("");
    setErrors({});
  };

  const activeCategoryLabel =
    CATEGORY_OPTIONS.find((c) => c.id === selectedCategory)?.label ??
    "Sto u restoranu";

  const formatGuests = (raw: string) => {
    const trimmed = raw.trim();
    if (/[a-zA-ZčćšžđČĆŠŽĐ]/.test(trimmed)) return trimmed;
    const num = Number(trimmed);
    if (num === 1) return "1 osoba";
    if (num >= 2 && num <= 4) return `${num} osobe`;
    return `${trimmed} osoba`;
  };

  return (
    <section
      id="rezervacija"
      className="py-20 lg:py-28 bg-[var(--bg-ground)]"
    >
      <div className="salas-wrap">
        {/* Head Row */}
        <div className="pb-12 lg:pb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display font-medium text-[clamp(2.1rem,4.3vw,3.5rem)] leading-[1.08] tracking-[-0.025em] text-[var(--ink-primary)] text-balance-heading">
              Najavite dolazak ili pošaljite upit
            </h2>
            <p className="text-[1.0625rem] text-[var(--ink-secondary)]">
              {SITE_META.arrivalNotice} Za brzu potvrdu istog dana pozovite{" "}
              <a
                href={SITE_META.primaryPhoneHref}
                className="font-semibold tabular-nums text-[var(--accent-crimson)] underline underline-offset-4"
              >
                {SITE_META.primaryPhoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>

        <div
          data-rule-reveal
          aria-hidden="true"
          className="h-px w-full bg-[var(--border-hairline)]"
        />

        {/* 5/7 Architectural Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 lg:pt-16 items-start">
          {/* Left 5 Columns: Rounded Estate Approach Photo + Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div data-media-reveal className="photo-frame aspect-[3/2] w-full">
              <Image
                src="/images/salas137/kako-do-nas.jpg"
                alt="Prilaz i spoljašnjost imanja Salaš 137 na Čeneju"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="space-y-6">
              <div className="pb-5 border-b border-[var(--border-hairline)] space-y-2">
                <h3 className="font-display text-xl font-medium text-[var(--ink-primary)]">
                  Adresa i pravac
                </h3>
                <p className="text-base text-[var(--ink-secondary)]">
                  {SITE_META.address}, {SITE_META.city}
                </p>
                <a
                  href={SITE_META.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link editorial-link-persistent text-[0.9375rem] font-semibold text-[var(--accent-crimson)] pt-1"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>Otvori lokaciju u Google Mapama</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="pb-5 border-b border-[var(--border-hairline)] space-y-2.5">
                <h3 className="font-display text-xl font-medium text-[var(--ink-primary)]">
                  Telefoni i elektronska pošta
                </h3>
                <div className="flex flex-col gap-1.5 text-base tabular-nums">
                  <a
                    href={SITE_META.primaryPhoneHref}
                    className="inline-flex items-center gap-2 font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-crimson)] transition-colors w-fit"
                  >
                    <Phone
                      className="w-4 h-4 text-[var(--accent-crimson)]"
                      aria-hidden="true"
                    />
                    <span>+381 62 773 137 (rezervacije)</span>
                  </a>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[0.9375rem] text-[var(--ink-muted)] pl-6">
                    {SITE_META.landlines.map((line) => (
                      <a
                        key={line.display}
                        href={line.href}
                        className="hover:text-[var(--ink-primary)] transition-colors"
                      >
                        {line.display}
                      </a>
                    ))}
                  </div>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="inline-flex items-center gap-2 text-[var(--ink-secondary)] hover:text-[var(--accent-crimson)] transition-colors w-fit pt-1"
                  >
                    <Mail
                      className="w-4 h-4 text-[var(--accent-crimson)]"
                      aria-hidden="true"
                    />
                    <span>{SITE_META.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Rounded Warm Linen Reservation Form */}
          <div
            data-panel-reveal
            className="lg:col-span-7 soft-panel bg-[var(--bg-surface)] p-7 sm:p-10 lg:p-12 border border-[var(--border-hairline)]"
          >
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="py-8 space-y-6"
              >
                <CheckCircle2
                  className="w-11 h-11 text-[var(--accent-crimson)]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div className="space-y-3">
                  <h3 className="font-display text-3xl font-medium text-[var(--ink-primary)]">
                    Upit je zabeležen
                  </h3>
                  <p className="text-base leading-relaxed text-[var(--ink-secondary)] max-w-[54ch]">
                    Hvala,{" "}
                    <strong className="text-[var(--ink-primary)]">{name}</strong>.
                    Pripremili smo podatke za kategoriju{" "}
                    <strong className="text-[var(--ink-primary)]">
                      {activeCategoryLabel}
                    </strong>{" "}
                    ({date}, {formatGuests(guests)}). Naš tim odgovara u
                    najkraćem roku, a za hitnu potvrdu možete pozvati{" "}
                    <a
                      href={SITE_META.primaryPhoneHref}
                      className="font-semibold tabular-nums text-[var(--accent-crimson)] underline underline-offset-4"
                    >
                      {SITE_META.primaryPhoneDisplay}
                    </a>
                    .
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="btn-secondary"
                  >
                    Pošaljite novi upit
                  </button>
                  <a href={SITE_META.primaryPhoneHref} className="btn-primary">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    Pozovite Salaš 137
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                {/* Category Pill Switcher */}
                <fieldset className="space-y-3">
                  <legend className="text-[0.9375rem] font-semibold text-[var(--ink-primary)]">
                    Vrsta rezervacije ili upita
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {CATEGORY_OPTIONS.map((option) => {
                      const active = selectedCategory === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => onCategoryChange(option.id)}
                          aria-pressed={active}
                          className={`min-h-[46px] px-4 py-2.5 rounded-full text-[0.9375rem] font-medium border transition-colors cursor-pointer ${
                            active
                              ? "bg-[var(--ink-primary)] text-[var(--ink-on-dark)] border-[var(--ink-primary)]"
                              : "bg-[var(--bg-ground)] text-[var(--ink-secondary)] border-[var(--border-hairline-strong)] hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label
                      htmlFor="booking-name"
                      className="block text-[0.9375rem] font-medium text-[var(--ink-primary)]"
                    >
                      Ime i prezime *
                    </label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name)
                          setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Npr. Marko Petrović"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full min-h-[48px] px-4 rounded-2xl bg-[var(--bg-ground)] border border-[var(--border-hairline-strong)] text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75 focus:border-[var(--accent-crimson)] focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="text-sm text-[var(--accent-crimson)] font-medium">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label
                      htmlFor="booking-phone"
                      className="block text-[0.9375rem] font-medium text-[var(--ink-primary)]"
                    >
                      Telefon *
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone)
                          setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="06X XXX XXXX"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full min-h-[48px] px-4 rounded-2xl bg-[var(--bg-ground)] border border-[var(--border-hairline-strong)] text-base tabular-nums text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75 focus:border-[var(--accent-crimson)] focus:outline-none transition-colors"
                    />
                    {errors.phone && (
                      <p className="text-sm text-[var(--accent-crimson)] font-medium">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Date & Time */}
                  <div className="space-y-2">
                    <label
                      htmlFor="booking-date"
                      className="block text-[0.9375rem] font-medium text-[var(--ink-primary)]"
                    >
                      Željeni datum i vreme *
                    </label>
                    <input
                      id="booking-date"
                      name="date"
                      type="text"
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        if (errors.date)
                          setErrors({ ...errors, date: undefined });
                      }}
                      placeholder={
                        selectedCategory === "hotel"
                          ? "Npr. 12–14. jun"
                          : "Npr. Subota u 15:00"
                      }
                      aria-invalid={Boolean(errors.date)}
                      className="w-full min-h-[48px] px-4 rounded-2xl bg-[var(--bg-ground)] border border-[var(--border-hairline-strong)] text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75 focus:border-[var(--accent-crimson)] focus:outline-none transition-colors"
                    />
                    {errors.date && (
                      <p className="text-sm text-[var(--accent-crimson)] font-medium">
                        {errors.date}
                      </p>
                    )}
                  </div>

                  {/* Guest Count */}
                  <div className="space-y-2">
                    <label
                      htmlFor="booking-guests"
                      className="block text-[0.9375rem] font-medium text-[var(--ink-primary)]"
                    >
                      Broj osoba *
                    </label>
                    <input
                      id="booking-guests"
                      name="guests"
                      type="text"
                      value={guests}
                      onChange={(e) => {
                        setGuests(e.target.value);
                        if (errors.guests)
                          setErrors({ ...errors, guests: undefined });
                      }}
                      placeholder={
                        selectedCategory === "dogadjaj"
                          ? "Npr. 120 gostiju"
                          : "Npr. 4 osobe"
                      }
                      aria-invalid={Boolean(errors.guests)}
                      className="w-full min-h-[48px] px-4 rounded-2xl bg-[var(--bg-ground)] border border-[var(--border-hairline-strong)] text-base tabular-nums text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75 focus:border-[var(--accent-crimson)] focus:outline-none transition-colors"
                    />
                    {errors.guests && (
                      <p className="text-sm text-[var(--accent-crimson)] font-medium">
                        {errors.guests}
                      </p>
                    )}
                  </div>
                </div>

                {/* Optional Email */}
                <div className="space-y-2">
                  <label
                    htmlFor="booking-email"
                    className="block text-[0.9375rem] font-medium text-[var(--ink-primary)]"
                  >
                    Email adresa (opciono)
                  </label>
                  <input
                    id="booking-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ime@domen.rs"
                    className="w-full min-h-[48px] px-4 rounded-2xl bg-[var(--bg-ground)] border border-[var(--border-hairline-strong)] text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75 focus:border-[var(--accent-crimson)] focus:outline-none transition-colors"
                  />
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <label
                    htmlFor="booking-note"
                    className="block text-[0.9375rem] font-medium text-[var(--ink-primary)]"
                  >
                    Dodatne želje ili napomena
                  </label>
                  <textarea
                    id="booking-note"
                    name="note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={
                      selectedCategory === "hotel"
                        ? "Tip sobe (francuski ležaj / dvokrevetna), sauna, dolazak sa decom..."
                        : selectedCategory === "dogadjaj"
                          ? "Vrsta proslave ili sastanka, Gazebo sala, noćenje za goste..."
                          : "Bašta ili sala, posna jela, jahanje u KK Viking..."
                    }
                    className="w-full p-4 rounded-2xl bg-[var(--bg-ground)] border border-[var(--border-hairline-strong)] text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75 focus:border-[var(--accent-crimson)] focus:outline-none resize-y transition-colors"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="btn-primary arrow-nudge w-full sm:w-auto"
                  >
                    <span>Pošaljite upit</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <p className="text-sm text-[var(--ink-muted)]">
                    Ponedeljkom je Salaš zatvoren za posete.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
