export const TEXT_REVEAL = {
  /** Above this word count, animate the element cleanly as one blurred/lifted block */
  maxWords: 60,
  /** Fraction of viewport height from the bottom edge where reveals trigger */
  enterRatio: 0.15,
  /** Individual word transition duration in seconds */
  duration: 0.68,
  /** Maximum randomized stagger spread across words in a single element (seconds) */
  maxSpread: 0.42,
  /** Initial blur in pixels */
  blurPx: 8,
  /** Initial vertical lift offset in pixels */
  liftPx: 14,
} as const;

/**
 * Leaf copy selectors: `li` is only targeted when it does NOT wrap nested
 * headings/paragraphs/blockquotes (so rich cards/rows animate each inner h3/p individually).
 */
const COPY_SELECTORS = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "p",
  "li:not(:has(h1, h2, h3, h4, h5, h6, p, blockquote))",
  "dt",
  "dd",
  "blockquote",
  "figcaption",
] as const;

/**
 * Elements inside chrome that must be readable the instant they appear:
 * navigation, header, forms, dialogs, live regions, and explicit opt-outs.
 */
export const skipSelector = [
  "header",
  "nav",
  "form",
  "[role='dialog']",
  "[role='status']",
  "[aria-live]",
  "[data-reveal='off']",
].join(", ");

/**
 * Shared candidate selector used by both the pre-paint stylesheet in root layout
 * and TextRevealGlobal's IntersectionObserver pass.
 */
export const candidateSelector = [
  ...COPY_SELECTORS.map((sel) => `main ${sel}, footer ${sel}`),
  `main span:not(:is(h1, h2, h3, h4, h5, h6, p, li, dt, dd, blockquote, figcaption, a, button, label) span):not(.reveal-word):not([aria-hidden='true'])`,
  `[data-reveal='text']`,
].join(", ");

/**
 * Generates the pre-paint stylesheet inlined in app/layout.tsx so copy hides
 * strictly from the shared selector contract before first paint (never flashes),
 * and is always guaranteed to be revealed by TextRevealGlobal.
 */
export function buildTextRevealPrepaintCss(): string {
  const skipNot = `:not(:is(${skipSelector})):not(:is(${skipSelector}) *)`;
  const pendingGuard = `:not([data-reveal-state='animating']):not([data-reveal-state='done'])`;

  const hiddenRules = [
    ...COPY_SELECTORS.flatMap((sel) => [
      `main ${sel}${skipNot}${pendingGuard}`,
      `footer ${sel}${skipNot}${pendingGuard}`,
    ]),
    `[data-reveal='text']${skipNot}${pendingGuard}`,
  ].join(",\n");

  return `
@media (prefers-reduced-motion: no-preference) {
  ${hiddenRules} {
    opacity: 0;
  }
}
`.trim();
}
