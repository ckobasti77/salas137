import gsap from "gsap";
import { TEXT_REVEAL } from "@/constants/textRevealConfig";

interface SplitRecord {
  wrappers: HTMLSpanElement[];
  originalNodes: { wrapper: HTMLSpanElement; textNode: Text }[];
}

const splitRegistry = new WeakMap<HTMLElement, SplitRecord>();

function isFlexOrGrid(el: HTMLElement): boolean {
  const display = window.getComputedStyle(el).display;
  return (
    display === "flex" ||
    display === "inline-flex" ||
    display === "grid" ||
    display === "inline-grid"
  );
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function shuffleIndices(length: number): number[] {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Splits an element's text nodes into `.reveal-word` spans by MOVING original
 * text nodes (never cloning subtrees), preserving React node handles and event
 * listeners on nested links/formatting.
 *
 * Returns an empty array if the element should animate as a single block
 * (flex/grid container or > TEXT_REVEAL.maxWords words).
 */
export function splitWords(el: HTMLElement): HTMLSpanElement[] {
  if (splitRegistry.has(el)) {
    return splitRegistry.get(el)!.wrappers;
  }

  const totalWords = countWords(el.textContent ?? "");
  if (totalWords === 0 || totalWords > TEXT_REVEAL.maxWords || isFlexOrGrid(el)) {
    return [];
  }

  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) {
        return NodeFilter.FILTER_REJECT;
      }
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (parent.closest(".reveal-word, svg, script, style, [aria-hidden='true']")) {
        return NodeFilter.FILTER_REJECT;
      }
      if (parent !== el && isFlexOrGrid(parent)) {
        return NodeFilter.FILTER_REJECT;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  const textNodes: Text[] = [];
  let current = walker.nextNode();
  while (current) {
    textNodes.push(current as Text);
    current = walker.nextNode();
  }

  if (textNodes.length === 0) return [];

  const wrappers: HTMLSpanElement[] = [];
  const originalNodes: { wrapper: HTMLSpanElement; textNode: Text }[] = [];

  for (const node of textNodes) {
    const parent = node.parentNode;
    if (!parent) continue;

    // Split text node in place using splitText() so original Text nodes are MOVED, never cloned
    let cursor: Text = node;

    while (cursor.nodeValue && cursor.nodeValue.length > 0) {
      const val = cursor.nodeValue;
      const leadingWsMatch = val.match(/^\s+/);
      if (leadingWsMatch) {
        const wsLen = leadingWsMatch[0].length;
        if (wsLen >= val.length) break;
        cursor = cursor.splitText(wsLen);
        continue;
      }

      const wordMatch = val.match(/^\S+/);
      if (!wordMatch) break;
      const wordLen = wordMatch[0].length;

      let nextCursor: Text | null = null;
      if (wordLen < val.length) {
        nextCursor = cursor.splitText(wordLen);
      }

      const span = document.createElement("span");
      span.className = "reveal-word";
      parent.insertBefore(span, cursor);
      span.appendChild(cursor); // MOVES the original Text node!

      wrappers.push(span);
      originalNodes.push({ wrapper: span, textNode: cursor });

      if (!nextCursor) break;
      cursor = nextCursor;
    }
  }

  if (wrappers.length > 0) {
    el.setAttribute("data-no-translate", "true");
    splitRegistry.set(el, { wrappers, originalNodes });
  }

  return wrappers;
}

/**
 * Restores a previously split element back to its clean unwrapped text nodes,
 * removing `.reveal-word` spans and `data-no-translate`.
 */
export function restoreWords(el: HTMLElement): void {
  const record = splitRegistry.get(el);
  if (record) {
    gsap.killTweensOf(record.wrappers);
    for (const { wrapper, textNode } of record.originalNodes) {
      const parent = wrapper.parentNode;
      if (parent) {
        parent.insertBefore(textNode, wrapper);
        parent.removeChild(wrapper);
      }
    }
    el.normalize();
    splitRegistry.delete(el);
  }
  gsap.killTweensOf(el);
  el.removeAttribute("data-no-translate");
}

/**
 * Animates an element's words in randomized order — blurred and lifted into place.
 * Falls back to a smooth blurred/lifted block reveal for flex/grid or >60-word copy.
 */
export function revealTextElement(
  el: HTMLElement,
  options?: { delayOffset?: number; restoreAfter?: boolean }
): void {
  const delayOffset = options?.delayOffset ?? 0;
  const restoreAfter = options?.restoreAfter ?? true;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    el.setAttribute("data-reveal-state", "done");
    el.style.opacity = "";
    return;
  }

  el.setAttribute("data-reveal-state", "animating");
  const words = splitWords(el);

  if (words.length === 0) {
    // Block reveal for flex/grid or >60 words (plain opacity, never autoAlpha)
    gsap.fromTo(
      el,
      {
        opacity: 0,
        y: TEXT_REVEAL.liftPx,
        filter: `blur(${TEXT_REVEAL.blurPx}px)`,
      },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: TEXT_REVEAL.duration,
        delay: delayOffset,
        ease: "power3.out",
        clearProps: "transform,filter,opacity",
        onComplete: () => {
          el.setAttribute("data-reveal-state", "done");
        },
      }
    );
    return;
  }

  // Ensure parent is visible while individual word spans hold the initial hidden/blurred state
  el.style.opacity = "1";

  const order = shuffleIndices(words.length);
  const spread = Math.min(TEXT_REVEAL.maxSpread, Math.max(0.14, words.length * 0.028));

  gsap.set(words, {
    opacity: 0,
    y: TEXT_REVEAL.liftPx,
    filter: `blur(${TEXT_REVEAL.blurPx}px)`,
  });

  let completed = 0;
  const total = words.length;

  order.forEach((wordIndex, rank) => {
    const wordEl = words[wordIndex];
    const progress = total > 1 ? rank / (total - 1) : 0;
    const delay = delayOffset + progress * spread;

    gsap.to(wordEl, {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      duration: TEXT_REVEAL.duration,
      delay,
      ease: "power3.out",
      clearProps: "transform,filter,opacity",
      onComplete: () => {
        completed += 1;
        if (completed === total) {
          if (restoreAfter) {
            restoreWords(el);
          }
          el.style.opacity = "";
          el.setAttribute("data-reveal-state", "done");
        }
      },
    });
  });
}
