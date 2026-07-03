/**
 * Careers page content.
 *
 * Purpose:
 *   Benefits, hiring process, and open positions. `OPEN_POSITIONS` matches the
 *   `JobOpening` type and is shaped to be replaced by an ATS/API response
 *   (e.g. Greenhouse/Lever) with no component changes.
 */
import {
  Globe,
  GraduationCap,
  HeartPulse,
  PieChart,
  FileText,
  Phone,
  Code,
  CheckCircle2,
} from 'lucide-react';
import type { FeatureItem, IconComponent, JobOpening } from '@/types';

/** Employee benefits — four offerings. */
export const BENEFITS: readonly FeatureItem[] = [
  {
    id: 'remote',
    title: 'Remote-first',
    description:
      'Work from anywhere in the world. We value output and deep work over office hours.',
    icon: Globe,
  },
  {
    id: 'learning',
    title: 'Learning budget',
    description:
      'An annual stipend for books, courses, and conferences to sharpen your engineering edge.',
    icon: GraduationCap,
  },
  {
    id: 'wellness',
    title: 'Health & wellness',
    description:
      'Premium global health insurance plus a monthly stipend for physical or mental wellness.',
    icon: HeartPulse,
  },
  {
    id: 'equity',
    title: 'Equity',
    description:
      'Every THEERRV employee is a shareholder. We succeed together as a collective.',
    icon: PieChart,
  },
];

/** Hiring process steps. */
export interface HiringStep {
  id: string;
  step: string;
  title: string;
  description: string;
  icon: IconComponent;
}

export const HIRING_PROCESS: readonly HiringStep[] = [
  {
    id: 'apply',
    step: '01',
    title: 'Application',
    description:
      'Send us your CV and a note on the problems you love to solve.',
    icon: FileText,
  },
  {
    id: 'intro',
    step: '02',
    title: 'Intro Call',
    description:
      'A relaxed conversation about your experience and our mission.',
    icon: Phone,
  },
  {
    id: 'technical',
    step: '03',
    title: 'Technical Deep-Dive',
    description: 'A practical, collaborative session — no whiteboard gotchas.',
    icon: Code,
  },
  {
    id: 'offer',
    step: '04',
    title: 'Offer',
    description: 'Meet the team, align on details, and receive your offer.',
    icon: CheckCircle2,
  },
];

/** Open roles (placeholder — replace with your ATS feed). */
export const OPEN_POSITIONS: readonly JobOpening[] = [
  {
    id: 'senior-backend',
    title: 'Senior Backend Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Distributed Systems',
  },
  {
    id: 'product-designer',
    title: 'Product Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Systems Architect',
  },
  {
    id: 'cloud-lead',
    title: 'Cloud Infrastructure Lead',
    department: 'Engineering',
    location: 'Europe / US East',
    type: 'Leadership',
  },
  {
    id: 'tpm',
    title: 'Technical Product Manager',
    department: 'Product',
    location: 'Remote',
    type: 'Product',
  },
];
