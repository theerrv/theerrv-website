/**
 * Home page content.
 *
 * Purpose:
 *   Single source of truth for everything shown on the landing page. Sections
 *   render by mapping over these arrays, so copy/order changes never touch JSX
 *   (and this file is trivially swappable for a CMS/API response later).
 *
 * Developer notes:
 *   - Icons are Lucide components referenced directly (tree-shaken).
 *   - Stats are illustrative placeholders — safe to edit.
 */
import {
  Target,
  Layers,
  Eye,
  Handshake,
  Code2,
  Globe,
  Smartphone,
  Cpu,
  Cloud,
  Workflow,
  Palette,
  Compass,
  Search,
  ClipboardList,
  PenTool,
  LayoutDashboard,
} from 'lucide-react';
import type { IconType } from 'react-icons';
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiRedis,
  SiGraphql,
  SiDocker,
  SiKubernetes,
  SiTerraform,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa6';
import type { FeatureItem, IconComponent, Service } from '@/types';

/** Hero headline + supporting copy (mirrors the reference site). */
export const HERO = {
  eyebrow: 'DoMe for your vision',
  title: 'Engineering Software That Moves Businesses Forward',
  subtitle:
    'We build scalable, secure digital solutions that align with your strategic goals. From architectural foundations to intelligent automation, we deliver technical excellence that translates to business growth.',
  primaryCta: { label: 'Book Consultation' },
  secondaryCta: { label: 'Explore Services' },
} as const;

/** Headline stats shown beneath the hero. */
export interface Stat {
  id: string;
  value: string;
  label: string;
}

export const STATS: readonly Stat[] = [
  { id: 'engineers', value: '150+', label: 'Engineers & designers' },
  { id: 'uptime', value: '99.9%', label: 'Platform uptime' },
  { id: 'clients', value: '40+', label: 'Enterprise partners' },
  { id: 'countries', value: '12', label: 'Countries served' },
];

/** The "THEERRV Advantage" — four pillars. */
export const ADVANTAGES: readonly FeatureItem[] = [
  {
    id: 'business-first',
    title: 'Business-First Approach',
    description:
      "We don't just write code; we solve business problems. Every feature is weighed against its ROI and long-term impact on your operations.",
    icon: Target,
  },
  {
    id: 'scalable',
    title: 'Scalable Architecture',
    description:
      'Systems designed from day one to handle massive traffic and data loads without re-architecture as you grow.',
    icon: Layers,
  },
  {
    id: 'transparent',
    title: 'Transparent Development',
    description:
      'Real-time access to progress with granular updates, so you always know exactly where your project stands.',
    icon: Eye,
  },
  {
    id: 'partnership',
    title: 'Long-Term Partnership',
    description:
      'Continuous support and iteration that keeps your product a competitive advantage well beyond launch.',
    icon: Handshake,
  },
];

/** Core engineering services (eight offerings) with a one-word value tag. */
export const SERVICES: readonly Service[] = [
  {
    id: 'custom-software',
    title: 'Custom Software',
    valueTag: 'Efficiency',
    description:
      'Bespoke systems built around your exact workflows — no templates, no compromises.',
    icon: Code2,
  },
  {
    id: 'web-apps',
    title: 'Web App Development',
    valueTag: 'Accessibility',
    description:
      'Fast, responsive web applications that reach your users on any device, anywhere.',
    icon: Globe,
  },
  {
    id: 'mobile-apps',
    title: 'Mobile App Development',
    valueTag: 'Engagement',
    description:
      'Native-quality iOS and Android experiences that keep users coming back.',
    icon: Smartphone,
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    valueTag: 'Innovation',
    description:
      'Intelligent automation and ML pipelines that remove manual work and unlock insight.',
    icon: Cpu,
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    valueTag: 'Agility',
    description:
      'Resilient cloud infrastructure and CI/CD that let you ship confidently and often.',
    icon: Cloud,
  },
  {
    id: 'enterprise-integration',
    title: 'Enterprise Integration',
    valueTag: 'Connectivity',
    description:
      'Seamless data pipelines that make your systems talk to each other automatically.',
    icon: Workflow,
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    valueTag: 'Satisfaction',
    description:
      'Human-centred interfaces that turn complex systems into intuitive experiences.',
    icon: Palette,
  },
  {
    id: 'consulting',
    title: 'Tech Consulting',
    valueTag: 'Strategy',
    description:
      'Architectural guidance and technical strategy that de-risk your biggest decisions.',
    icon: Compass,
  },
];

/** "How We Build" — five-step delivery process. */
export interface ProcessStep {
  id: string;
  step: string;
  title: string;
  description: string;
  icon: IconComponent;
}

export const PROCESS: readonly ProcessStep[] = [
  {
    id: 'discovery',
    step: '01',
    title: 'Discovery',
    description:
      'We immerse ourselves in your business to understand goals, constraints, and users.',
    icon: Search,
  },
  {
    id: 'requirements',
    step: '02',
    title: 'Requirements',
    description:
      'Ambiguity becomes a precise, prioritised specification everyone aligns on.',
    icon: ClipboardList,
  },
  {
    id: 'architecture',
    step: '03',
    title: 'Architecture',
    description:
      'We design a scalable, secure technical foundation before a line of feature code.',
    icon: Layers,
  },
  {
    id: 'design',
    step: '04',
    title: 'UI/UX Design',
    description:
      'Interfaces are prototyped and validated so the build starts with clarity.',
    icon: PenTool,
  },
  {
    id: 'development',
    step: '05',
    title: 'Development',
    description:
      'Iterative delivery with continuous testing, review, and transparent progress.',
    icon: LayoutDashboard,
  },
];

/**
 * Technology stack — a flat, ordered list (frontend → backend → cloud) for the
 * marquee on the home page. Each item carries its brand glyph and brand colour
 * so the strip reads as real logos, not text chips.
 */
export interface TechItem {
  name: string;
  icon: IconType;
  /** Official brand colour (hex) applied to the glyph. */
  color: string;
}

export const TECH_STACK: readonly TechItem[] = [
  // Frontend
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#0B1C30' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
  // Backend & data
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
  { name: 'Python', icon: SiPython, color: '#3776AB' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'Redis', icon: SiRedis, color: '#DC382D' },
  { name: 'GraphQL', icon: SiGraphql, color: '#E10098' },
  // Cloud & DevOps
  { name: 'AWS', icon: FaAws, color: '#FF9900' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
  { name: 'Kubernetes', icon: SiKubernetes, color: '#326CE5' },
  { name: 'Terraform', icon: SiTerraform, color: '#7B42BC' },
];
