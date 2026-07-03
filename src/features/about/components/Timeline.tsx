/**
 * Timeline
 * --------
 * Purpose:
 *   Vertical milestone timeline for the "THEERRV Journey" on the About page.
 *
 * Props:
 *   - items: ordered TimelineItem[] (year, title, description).
 *
 * Responsibilities:
 *   - Render a connected vertical list with a marker per milestone and a
 *     staggered scroll reveal.
 */
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, VIEWPORT_ONCE } from '@/constants/motion';
import type { TimelineItem } from '@/data/about';

interface TimelineProps {
  items: readonly TimelineItem[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <motion.ol
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className="relative mx-auto max-w-2xl"
    >
      {/* Vertical spine */}
      <span
        aria-hidden="true"
        className="absolute left-[15px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-primary-200 via-primary-200 to-transparent"
      />

      {items.map((item) => (
        <motion.li
          key={item.id}
          variants={fadeInUp}
          className="relative flex gap-6 pb-10 last:pb-0"
        >
          <span className="relative z-10 mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary-100 bg-white shadow-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-primary-600" />
          </span>
          <div>
            <span className="text-sm font-bold text-primary-600">
              {item.year}
            </span>
            <h3 className="mt-1 text-lg font-semibold text-ink">
              {item.title}
            </h3>
            <p className="mt-1 leading-relaxed text-ink-500">
              {item.description}
            </p>
          </div>
        </motion.li>
      ))}
    </motion.ol>
  );
}
