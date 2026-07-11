/**
 * Tests for the contact form Zod schema.
 * This is the app's core validation logic — the gate before a lead is sent —
 * so it's worth locking the rules down with tests.
 */
import { describe, it, expect } from 'vitest';
import { contactSchema } from './contactSchema';

const valid = {
  fullName: 'Jane Doe',
  company: 'Acme Inc.',
  email: 'jane@acme.com',
  service: 'Software Engineering',
  budget: '$50k – $100k',
  message: 'We need a scalable platform built and launched this quarter.',
} as const;

describe('contactSchema', () => {
  it('accepts a fully valid submission', () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it('rejects an invalid email', () => {
    const result = contactSchema.safeParse({ ...valid, email: 'not-an-email' });
    expect(result.success).toBe(false);
  });

  it('rejects a message shorter than 10 characters', () => {
    const result = contactSchema.safeParse({ ...valid, message: 'too short' });
    expect(result.success).toBe(false);
  });

  it('rejects a service outside the allowed options', () => {
    const result = contactSchema.safeParse({ ...valid, service: 'Astrology' });
    expect(result.success).toBe(false);
  });

  it('trims surrounding whitespace on text fields', () => {
    const result = contactSchema.safeParse({ ...valid, fullName: '  Jane Doe  ' });
    expect(result.success && result.data.fullName).toBe('Jane Doe');
  });
});
