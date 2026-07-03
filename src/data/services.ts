/**
 * Services page content.
 *
 * Purpose:
 *   Detailed, alternating-layout service sections. Each entry drives one
 *   full-width feature block on the Services page. Mirrors the reference
 *   site's five specialized solutions.
 *
 * Developer notes:
 *   - `features` renders as a checklist inside each block.
 *   - Order here == order on the page; layout alternates automatically.
 */
import { Code2, Workflow, BarChart3, CloudCog, BellRing } from 'lucide-react';
import type { IconComponent } from '@/types';

export interface ServiceDetail {
  id: string;
  title: string;
  /** Short tagline shown under the title. */
  tagline: string;
  description: string;
  /** Concrete capabilities, rendered as a checklist. */
  features: readonly string[];
  icon: IconComponent;
}

export const SERVICE_DETAILS: readonly ServiceDetail[] = [
  {
    id: 'custom-software',
    title: 'Custom Software & Websites',
    tagline: 'Full working products — not templates',
    description:
      'Complete web applications, customer portals, and internal tools built around your exact processes. Everything is engineered to your requirements, owned by you, and ready to grow.',
    features: [
      'Customer-facing portals & dashboards',
      'Internal operations & admin tools',
      'Marketing sites with a headless CMS',
      'API-first, integration-ready builds',
    ],
    icon: Code2,
  },
  {
    id: 'systems-integration',
    title: 'Connecting Your Systems',
    tagline: 'Make your tools talk to each other',
    description:
      'Two systems that don’t communicate create manual work and errors. We build the pipelines so data flows automatically between your apps, databases, and third-party services.',
    features: [
      'ERP, CRM & accounting integrations',
      'Event-driven data pipelines',
      'Third-party & partner API connections',
      'Automated sync & reconciliation',
    ],
    icon: Workflow,
  },
  {
    id: 'dashboards',
    title: 'Dashboards & Live Reports',
    tagline: 'See your numbers, not spreadsheets',
    description:
      'Real-time Power BI and custom dashboards that surface the metrics that matter — so decisions are driven by live data instead of exported Excel files.',
    features: [
      'Real-time Power BI dashboards',
      'Custom KPI & analytics views',
      'Scheduled & automated reporting',
      'Role-based data access',
    ],
    icon: BarChart3,
  },
  {
    id: 'cloud-hosting',
    title: 'Cloud Hosting on Azure',
    tagline: 'Online 24/7, scales automatically',
    description:
      'We move your software to Microsoft Azure so it stays available around the clock and scales with demand — with monitoring, backups, and security handled for you.',
    features: [
      'Managed Azure deployment',
      'Auto-scaling & load balancing',
      'Automated backups & disaster recovery',
      'Security hardening & monitoring',
    ],
    icon: CloudCog,
  },
  {
    id: 'monitoring',
    title: 'Real-Time Alerts & Monitoring',
    tagline: 'Know the moment something breaks',
    description:
      'When something goes wrong, the right person is notified instantly — not two hours later. Proactive monitoring keeps small issues from becoming outages.',
    features: [
      'Uptime & health monitoring',
      'Instant incident alerting',
      'Performance & error tracking',
      'On-call escalation workflows',
    ],
    icon: BellRing,
  },
];
