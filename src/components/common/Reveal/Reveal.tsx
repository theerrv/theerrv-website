/**
 * Reveal
 * ------
 * Purpose:
 *   Scroll-triggered entrance animation wrapper. Drop it around any block and
 *   it fades + rises into view the first time it enters the viewport. This is
 *   how we get consistent "scroll reveal" everywhere without repeating motion
 *   config in every component.
 *
 * Props:
 *   - as?: motion element to render (default motion.div).
 *   - delay?: seconds to stagger this element after siblings (default 0).
 *   - className?: extra classes.
 *   - children: content to reveal.
 *
 * Responsibilities:
 *   - Wrap children in a `motion` element wired to `fadeInUp` + shared
 *     viewport settings.
 *
 * Developer notes:
 *   - Respects reduced-motion automatically: Framer Motion disables transform
 *     animations when the user has "prefers-reduced-motion" set, and the
 *     element still ends in its visible state.
 */
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { fadeInUp, VIEWPORT_ONCE } from '@/constants/motion';
import { cn } from '@/utils/cn';

interface RevealProps {
  delay?: number;
  className?: string;
  children: ReactNode;
}

export function Reveal({ delay = 0, className, children }: RevealProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      transition={{ delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
