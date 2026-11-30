import type { Metadata, Viewport } from "next";
import { Brygada_1918, Source_Sans_3 } from "next/font/google";
import { buildTextRevealPrepaintCss } from "@/constants/textRevealConfig";
import "./globals.css";

const brygada = Brygada_1918({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const textRevealPrepaintCss = buildTextRevealPrepaintCss();

export const viewport: Viewport = {
  themeColor: "#F6F1E7",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Salaš 137 | Čenej, Novi Sad — Vaš susret sa tradicijom",
  description:
    "Autentični vojvođanski salaš na Čeneju nadomak Novog Sada. Tradicionalna kuhinja bez zamrzavanja, 13 hotelskih soba u Alt Deutsche stilu, Konjički klub Viking, venčanja i proslave.",
  keywords: [
    "Salaš 137",
    "Čenej",
    "Novi Sad",
    "vojvođanska kuhinja",
    "restoran Čenej",
    "hotel Alt Deutsche",
    "Konjički klub Viking",
    "venčanja na salašu",
    "Gazebo sala",
  ],
  openGraph: {
    title: "Salaš 137 | Čenej, Novi Sad — Vaš susret sa tradicijom",
    description:
      "Tradicionalna vojvođanska kuhinja, 13 soba u Alt Deutsche stilu, 20 konja KK Viking i venčanja pod otvorenim nebom na 10 km od Novog Sada.",
    locale: "sr_RS",
    type: "website",
    siteName: "Salaš 137",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="sr"
      className={`${brygada.variable} ${sourceSans.variable} antialiased`}
    >
      <head>
        <style
          id="text-reveal-prepaint"
          dangerouslySetInnerHTML={{ __html: textRevealPrepaintCss }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-ground)] text-[var(--ink-primary)]">
        <a href="#sadrzaj" className="skip-link">
          Preskoči na glavni sadržaj
        </a>
        {children}
      </body>
    </html>
  );
}
