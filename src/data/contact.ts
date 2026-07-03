/**
 * Contact page content.
 *
 * Purpose:
 *   Static options for the contact form's select fields, and the contact
 *   method cards. Keeping the option lists here (not in the form component)
 *   means they can be reused by the Zod schema for validation and swapped
 *   easily.
 */
import { Mail, Phone, Clock, MapPin } from 'lucide-react';
import type { IconComponent } from '@/types';
import { SITE } from '@/constants/site';

/** Options for the "Service interested" select. */
export const SERVICE_OPTIONS = [
  'Software Engineering',
  'Infrastructure Architecture',
  'Security & Compliance',
  'General Consulting',
] as const;

/** Options for the "Estimated budget" select. */
export const BUDGET_OPTIONS = [
  '$10k – $50k',
  '$50k – $100k',
  '$100k – $250k',
  '$250k+',
] as const;

/** Contact-method cards shown alongside the form. */
export interface ContactMethod {
  id: string;
  label: string;
  value: string;
  href?: string;
  icon: IconComponent;
}

export const CONTACT_METHODS: readonly ContactMethod[] = [
  {
    id: 'email',
    label: 'Email',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    icon: Mail,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: SITE.phone,
    href: SITE.phoneHref,
    icon: Phone,
  },
  {
    id: 'hours',
    label: 'Business Hours',
    value: SITE.businessHours,
    icon: Clock,
  },
  {
    id: 'location',
    label: 'Location',
    value: SITE.location,
    href: 'https://maps.google.com/?q=Vellore,Tamil+Nadu,India',
    icon: MapPin,
  },
];
