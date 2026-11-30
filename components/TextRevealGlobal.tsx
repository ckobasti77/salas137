"use client";

import { useEffect } from "react";
import {
  TEXT_REVEAL,
  candidateSelector,
  skipSelector,
} from "@/constants/textRevealConfig";
import { revealTextElement, restoreWords } from "@/lib/textReveal";

/**
 * Mounts once in the app shell and renders nothing.
 * Observes all visible semantic leaf copy elements site-wide and reveals them
 * word by word, in random order, blurred and lifted, as they cross into the viewport.
 */
export function TextRevealGlobal() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const rawCandidates = Array.from(
      document.querySelectorAll<HTMLElement>(candidateSelector)
    );

    const candidates = rawCandidates.filter((el) => {
      if (el.matches(skipSelector) || el.closest(skipSelector)) return false;
      if (!el.textContent?.trim()) return false;
      // Do not double-observe a child copy node nested inside an already-candidate ancestor
      let parent = el.parentElement;
      while (parent) {
        if (rawCandidates.includes(parent)) return false;
        parent = parent.parentElement;
      }
      return true;
    });

    if (prefersReducedMotion) {
      candidates.forEach((el) => {
        el.setAttribute("data-reveal-state", "done");
      });
      return;
    }

    const pending = new Set<HTMLElement>();

    const triggerReveal = (el: HTMLElement, delayOffset = 0) => {
      if (!pending.has(el)) return;
      pending.delete(el);
      observer.unobserve(el);
      revealTextElement(el, { delayOffset, restoreAfter: true });
    };

    const marginBottomPct = Math.round(TEXT_REVEAL.enterRatio * 100);
    const observer = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            triggerReveal(el, Math.min(batchIdx * 0.045, 0.22));
            batchIdx += 1;
          }
        });
      },
      {
        root: null,
        rootMargin: `0px 0px -${marginBottomPct}% 0px`,
        threshold: 0.01,
      }
    );

    const vh = window.innerHeight;
    let initialBatch = 0;

    candidates.forEach((el) => {
      // Hidden responsive branches (display: none) cannot intersect; mark done immediately
      if (el.offsetParent === null) {
        el.setAttribute("data-reveal-state", "done");
        return;
      }

      el.setAttribute("data-reveal-state", "pending");
      pending.add(el);

      const rect = el.getBoundingClientRect();
      if (
        rect.width > 0 &&
        rect.height > 0 &&
        rect.top < vh * 0.96 &&
        rect.bottom > 0
      ) {
        triggerReveal(el, 0.05 + initialBatch * 0.06);
        initialBatch += 1;
      } else {
        observer.observe(el);
      }
    });

    // Guarantee elements near the very bottom of the page (within the bottom 15% zone)
    // still reveal when the user scrolls to the bottom of the document.
    const checkBottomEdge = () => {
      if (pending.size === 0) return;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const nearBottom = scrollBottom >= docHeight - 140;

      pending.forEach((el) => {
        if (el.offsetParent === null) {
          pending.delete(el);
          observer.unobserve(el);
          el.setAttribute("data-reveal-state", "done");
          return;
        }
        const rect = el.getBoundingClientRect();
        const enteredNormally =
          rect.top < window.innerHeight * (1 - TEXT_REVEAL.enterRatio);
        const visibleNearBottom =
          nearBottom && rect.top < window.innerHeight + 24;
        if (enteredNormally || visibleNearBottom) {
          triggerReveal(el, 0);
        }
      });
    };

    window.addEventListener("scroll", checkBottomEdge, { passive: true });
    window.addEventListener("resize", checkBottomEdge, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", checkBottomEdge);
      window.removeEventListener("resize", checkBottomEdge);
      candidates.forEach((el) => {
        restoreWords(el);
      });
    };
  }, []);

  return null;
}
