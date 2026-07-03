/**
 * About page content.
 *
 * Purpose:
 *   Mission/vision, core values, company timeline, highlights, and trust
 *   factors. Mirrors the reference site's About narrative.
 */
import {
  Hammer,
  Lightbulb,
  Eye,
  Users,
  ShieldCheck,
  Gauge,
  Award,
  Rocket,
} from 'lucide-react';
import type { FeatureItem, IconComponent } from '@/types';

export const MISSION = {
  eyebrow: 'Our Mission',
  text: 'To empower enterprises with scalable, high-integrity software solutions that bridge the gap between technical complexity and human intuition.',
} as const;

export const VISION = {
  eyebrow: 'Our Vision',
  text: 'To become the global gold standard for architectural tech, where every piece of code we write defines new benchmarks in performance and transparency.',
} as const;

/** Foundations of Excellence — four core values. */
export const VALUES: readonly FeatureItem[] = [
  {
    id: 'excellence',
    title: 'Engineering Excellence',
    description:
      'A commitment to craftsmanship — code that prioritises maintainability, performance, and long-term clarity.',
    icon: Hammer,
  },
  {
    id: 'innovation',
    title: 'Innovation',
    description:
      'We meet complex challenges with creative problem-solving and the disciplined adoption of advanced technology.',
    icon: Lightbulb,
  },
  {
    id: 'transparency',
    title: 'Transparency',
    description:
      'Candid dialogue and clear processes that yield predictable, dependable results.',
    icon: Eye,
  },
  {
    id: 'partnership',
    title: 'Customer Partnership',
    description:
      'We treat clients as partners — their achievements are our primary measure of success.',
    icon: Users,
  },
];

/** The THEERRV Journey — timeline milestones. */
export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  description: string;
}

export const TIMELINE: readonly TimelineItem[] = [
  {
    id: 'founded',
    year: '2026',
    title: 'Founded',
    description:
      'Started by senior architects in a small studio, driven by a belief in architectural integrity.',
  },
  {
    id: 'today',
    year: 'Today',
    title: 'Scaling Partnerships',
    description:
      'Partnering with technology leaders on infrastructure modernization and platform deployment.',
  },
  {
    id: 'future',
    year: 'Future',
    title: 'Global Presence',
    description:
      'Establishing innovation centres across three continents for continuous engineering support.',
  },
];

/** Company highlights / stats strip. */
export interface Highlight {
  id: string;
  value: string;
  label: string;
}

export const HIGHLIGHTS: readonly Highlight[] = [
  { id: 'engineers', value: '150+', label: 'Engineers & designers' },
  { id: 'projects', value: '200+', label: 'Systems delivered' },
  { id: 'retention', value: '96%', label: 'Client retention' },
  { id: 'countries', value: '12', label: 'Countries served' },
];

/** Trust factors — why enterprises rely on us. */
export interface TrustFactor {
  id: string;
  title: string;
  description: string;
  icon: IconComponent;
}

export const TRUST_FACTORS: readonly TrustFactor[] = [
  {
    id: 'certified',
    title: 'Certified Expertise',
    description:
      'Advanced certifications across AWS, Kubernetes, and cloud security.',
    icon: Award,
  },
  {
    id: 'performance',
    title: 'Performance by Default',
    description:
      'Optimisation is prioritised from the first line of code, not bolted on later.',
    icon: Gauge,
  },
  {
    id: 'security',
    title: 'Security-Integrated',
    description:
      'Security is architected in — never treated as supplementary protection.',
    icon: ShieldCheck,
  },
  {
    id: 'delivery',
    title: 'Reliable Delivery',
    description:
      'Predictable milestones and transparent progress on every engagement.',
    icon: Rocket,
  },
];
