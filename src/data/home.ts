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
  Landmark,
  HeartPulse,
  ShoppingCart,
  Truck,
  Boxes,
  Factory,
} from 'lucide-react';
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

/** Technology stack, grouped. */
export interface TechGroup {
  id: string;
  label: string;
  items: readonly string[];
}

export const TECH_STACK: readonly TechGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    label: 'Backend & Data',
    items: ['Node.js', 'Python', 'PostgreSQL', 'Redis', 'GraphQL'],
  },
  {
    id: 'cloud',
    label: 'Cloud & DevOps',
    items: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
  },
];

/** Industries served (placeholder set — easy to curate). */
export const INDUSTRIES: readonly FeatureItem[] = [
  {
    id: 'fintech',
    title: 'Fintech',
    description: 'Secure, compliant platforms for payments and banking.',
    icon: Landmark,
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description: 'HIPAA-conscious systems for care and diagnostics.',
    icon: HeartPulse,
  },
  {
    id: 'ecommerce',
    title: 'E-commerce',
    description: 'High-conversion storefronts built to scale on demand.',
    icon: ShoppingCart,
  },
  {
    id: 'logistics',
    title: 'Logistics',
    description: 'Real-time tracking and optimisation across the supply chain.',
    icon: Truck,
  },
  {
    id: 'saas',
    title: 'SaaS',
    description: 'Multi-tenant products engineered for rapid growth.',
    icon: Boxes,
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    description: 'IoT and automation for the connected factory floor.',
    icon: Factory,
  },
];
