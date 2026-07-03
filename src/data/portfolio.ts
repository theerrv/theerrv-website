/**
 * Portfolio content.
 *
 * Purpose:
 *   Placeholder project data for the Portfolio page. These are intentionally
 *   generic, non-fabricated placeholders — replace each field with a real case
 *   study when available. The shape matches a likely CMS/API model, so this
 *   file can be swapped for a fetch with zero component changes.
 *
 * How to replace:
 *   - Set `imageUrl` to a real screenshot (omit it to keep the styled
 *     placeholder).
 *   - Update name/industry/description/results with the real engagement.
 *   - Keep `status` in sync using the ProjectStatus enum.
 */
import { type Project, ProjectStatus } from '@/types';

export const PROJECTS: readonly Project[] = [
  {
    id: 'project-01',
    name: 'Enterprise Operations Platform',
    industry: 'Logistics',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    description:
      'Placeholder — a unified platform concept consolidating fragmented internal tools into a single operational dashboard.',
    results: 'Replace with measurable outcome (e.g. “-38% manual processing”).',
    status: ProjectStatus.Live,
  },
  {
    id: 'project-02',
    name: 'Customer Analytics Portal',
    industry: 'SaaS',
    technologies: ['Next.js', 'TypeScript', 'GraphQL', 'Redis'],
    description:
      'Placeholder — a self-service analytics portal surfacing real-time product usage to customers.',
    results: 'Replace with measurable outcome (e.g. “+22% activation rate”).',
    status: ProjectStatus.InProgress,
  },
  {
    id: 'project-03',
    name: 'Payments Integration Hub',
    industry: 'Fintech',
    technologies: ['Python', 'Kubernetes', 'PostgreSQL', 'Terraform'],
    description:
      'Placeholder — a compliant integration layer connecting multiple payment providers behind one API.',
    results:
      'Replace with measurable outcome (e.g. “99.99% transaction success”).',
    status: ProjectStatus.Completed,
  },
  {
    id: 'project-04',
    name: 'Clinical Scheduling System',
    industry: 'Healthcare',
    technologies: ['React', 'Node.js', 'Azure', 'Docker'],
    description:
      'Placeholder — a scheduling and records concept designed around privacy-first workflows.',
    results: 'Replace with measurable outcome (e.g. “-45% no-show rate”).',
    status: ProjectStatus.Prototype,
  },
  {
    id: 'project-05',
    name: 'Commerce Storefront Rebuild',
    industry: 'E-commerce',
    technologies: ['Next.js', 'Tailwind CSS', 'GraphQL', 'AWS'],
    description:
      'Placeholder — a high-performance storefront concept engineered for peak-season traffic.',
    results: 'Replace with measurable outcome (e.g. “+31% conversion”).',
    status: ProjectStatus.Live,
  },
  {
    id: 'project-06',
    name: 'Factory Telemetry Dashboard',
    industry: 'Manufacturing',
    technologies: ['React', 'Python', 'Redis', 'Kubernetes'],
    description:
      'Placeholder — an IoT telemetry dashboard concept for monitoring connected equipment in real time.',
    results:
      'Replace with measurable outcome (e.g. “-27% unplanned downtime”).',
    status: ProjectStatus.InProgress,
  },
];
