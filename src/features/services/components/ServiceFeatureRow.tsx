/**
 * ServiceFeatureRow
 * -----------------
 * Purpose:
 *   One full-width service block on the Services page, with an alternating
 *   two-column layout (illustration panel + content). Consecutive rows flip
 *   sides to create visual rhythm.
 *
 * Props:
 *   - detail: the ServiceDetail to render.
 *   - reversed: when true, the illustration sits on the right (used for odd
 *     rows).
 *
 * Responsibilities:
 *   - Present the title, tagline, description, and feature checklist.
 *   - Render a branded "illustration" panel (an icon-driven placeholder — swap
 *     for real artwork by replacing the panel contents).
 */
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Badge } from '@/components/common';
import { fadeInUp, staggerContainer, VIEWPORT_ONCE } from '@/constants/motion';
import { cn } from '@/utils/cn';
import type { ServiceDetail } from '@/data/services';

interface ServiceFeatureRowProps {
  detail: ServiceDetail;
  reversed?: boolean;
}

export function ServiceFeatureRow({
  detail,
  reversed = false,
}: ServiceFeatureRowProps) {
  const Icon = detail.icon;

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
    >
      {/* Illustration panel */}
      <motion.div
        variants={fadeInUp}
        className={cn('order-1', reversed ? 'lg:order-2' : 'lg:order-1')}
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-black/5 bg-gradient-to-br from-primary-50 via-white to-surface-muted shadow-card">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(theme(colors.primary.200)_1px,transparent_1px)] [background-size:24px_24px] opacity-50"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="inline-flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-primary-600 shadow-card-hover">
              <Icon className="h-12 w-12" aria-hidden="true" />
            </span>
          </div>
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        variants={fadeInUp}
        className={cn('order-2', reversed ? 'lg:order-1' : 'lg:order-2')}
      >
        <Badge variant="primary">{detail.tagline}</Badge>
        <h2 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          {detail.title}
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-ink-500">
          {detail.description}
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {detail.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                <Check className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="text-sm text-ink-700">{feature}</span>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
}
