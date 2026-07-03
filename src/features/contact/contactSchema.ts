/**
 * Contact form schema (Zod).
 *
 * Purpose:
 *   Declarative validation + the single source of truth for the contact form's
 *   shape. `ContactFormValues` is inferred from the schema, so the form, the
 *   resolver, and the submit service all stay in lockstep — change a rule here
 *   and types update everywhere.
 *
 * Developer notes:
 *   - `enum([...arr])` ties the selects to the option lists in data/contact,
 *     guaranteeing the UI and validation can't drift.
 */
import { z } from 'zod';
import { SERVICE_OPTIONS, BUDGET_OPTIONS } from '@/data/contact';

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(80, 'That name is too long.'),
  company: z
    .string()
    .trim()
    .min(2, 'Please enter your company name.')
    .max(80, 'That company name is too long.'),
  email: z
    .string()
    .trim()
    .min(1, 'Work email is required.')
    .email('Please enter a valid email address.'),
  service: z.enum(SERVICE_OPTIONS, {
    errorMap: () => ({ message: 'Please select a service.' }),
  }),
  budget: z.enum(BUDGET_OPTIONS, {
    errorMap: () => ({ message: 'Please select a budget range.' }),
  }),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a little more detail (10+ characters).')
    .max(2000, 'Message is too long (2000 characters max).'),
});

/** Strongly-typed form values, inferred from the schema. */
export type ContactFormValues = z.infer<typeof contactSchema>;
