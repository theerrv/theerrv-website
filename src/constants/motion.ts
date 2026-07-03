/**
 * Shared Framer Motion variants & timings.
 *
 * Purpose:
 *   Reusable animation presets so every page/section animates consistently
 *   (same easing, same distances) instead of each component inventing its own.
 *
 * Usage:
 *   <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" />
 *   <motion.ul variants={staggerContainer} .../>  // children use `fadeInUp`
 */
import type { Variants } from 'framer-motion';

/**
 * Standard easing curve (a soft "ease-out") used app-wide, expressed as a
 * cubic-bezier tuple. Typed as a fixed 4-tuple so Framer Motion accepts it as
 * a bezier `Easing` value.
 */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Fade + rise. The workhorse entrance animation. */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT },
  },
};

/** Simple opacity fade (no movement) — good for hero backgrounds. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: EASE_OUT } },
};

/**
 * Parent container that reveals children one after another.
 * Pair with `fadeInUp` on each child.
 */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

/**
 * Page-level enter transition used by the route wrapper (PageTransition).
 * Enter-only by design — see AnimatedOutlet for why navigation isn't gated on
 * an exit animation.
 */
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE_OUT },
  },
};

/** Shared viewport config so scroll-reveals trigger consistently. */
export const VIEWPORT_ONCE = { once: true, amount: 0.2 } as const;
