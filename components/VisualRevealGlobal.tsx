"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Global GSAP visual reveal orchestrator for non-text architectural elements:
 * - [data-media-reveal]: clip-path curtain sweep + inner photo scale settle
 * - [data-panel-reveal]: architectural rise & gentle scale (never fights text-reveal opacity)
 * - [data-rule-reveal]: horizontal hairline left-to-right draw
 *
 * Uses toggleActions: "play none none none" (never `once: true`) so ScrollTrigger's
 * internal trigger list is never mutated mid-refresh alongside pinned sections.
 */
export function VisualRevealGlobal() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Cinematic Media Curtain Reveals
      gsap.utils
        .toArray<HTMLElement>("[data-media-reveal]")
        .forEach((frame) => {
          const img = frame.querySelector("img");
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: frame,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          });

          tl.fromTo(
            frame,
            {
              clipPath: "inset(14% 0% 0% 0% round 20px)",
              y: 26,
            },
            {
              clipPath: "inset(0% 0% 0% 0% round 20px)",
              y: 0,
              duration: 1.05,
              ease: "power4.out",
              clearProps: "clipPath,transform",
            },
            0
          );

          if (
            img &&
            !img.classList.contains("parallax-img") &&
            !img.classList.contains("rest-parallax") &&
            !img.classList.contains("bleed-horse-img")
          ) {
            tl.fromTo(
              img,
              { scale: 1.14 },
              {
                scale: 1,
                duration: 1.2,
                ease: "power3.out",
                clearProps: "transform",
              },
              0
            );
          }
        });

      // 2. Architectural Panel / Card Lift Reveals (transform-only so text-reveal owns text opacity)
      gsap.utils
        .toArray<HTMLElement>("[data-panel-reveal]")
        .forEach((panel, idx) => {
          gsap.fromTo(
            panel,
            { y: 32, scale: 0.975 },
            {
              y: 0,
              scale: 1,
              duration: 0.9,
              delay: (idx % 3) * 0.05,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: panel,
                start: "top 90%",
                toggleActions: "play none none none",
              },
            }
          );
        });

      // 3. Hairline Draw Reveals
      gsap.utils
        .toArray<HTMLElement>("[data-rule-reveal]")
        .forEach((rule) => {
          gsap.fromTo(
            rule,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.9,
              ease: "power3.inOut",
              clearProps: "transform",
              scrollTrigger: {
                trigger: rule,
                start: "top 92%",
                toggleActions: "play none none none",
              },
            }
          );
        });

      // Sort and refresh triggers in top-to-bottom DOM order after all sections mount
      requestAnimationFrame(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
    });

    return () => mm.revert();
  }, []);

  return null;
}
