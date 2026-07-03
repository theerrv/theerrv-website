/**
 * PageTransition
 * --------------
 * Purpose:
 *   Wraps a page's content so it animates in on navigation. The router keys
 *   this component by pathname (see AnimatedOutlet), so each new page remounts
 *   and replays the `initial → animate` enter transition.
 *
 * Props:
 *   - children: the page content.
 *
 * Responsibilities:
 *   - Apply the shared `pageTransition` enter variants only. No layout/styling.
 */
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { pageTransition } from '@/constants/motion';

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate">
      {children}
    </motion.div>
  );
}
