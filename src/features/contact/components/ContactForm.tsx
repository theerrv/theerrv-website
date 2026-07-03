/**
 * ContactForm
 * -----------
 * Purpose:
 *   The lead-capture form. Validates with Zod (via React Hook Form) and submits
 *   through `contactService`, surfacing loading, success, and error states.
 *
 * Responsibilities:
 *   - Wire fields to RHF `register` + show per-field errors.
 *   - Manage submission status (idle → submitting → success | error).
 *   - Reset on success and offer to send another message.
 *
 * Developer notes:
 *   - Business logic is intentionally thin here; the network detail lives in
 *     `@/services/contactService`, ready for real backend wiring.
 */
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { Button, Card } from '@/components/common';
import { Input, TextArea, Select, Spinner } from '@/components/ui';
import { SERVICE_OPTIONS, BUDGET_OPTIONS } from '@/data/contact';
import { ROUTES } from '@/constants/routes';
import { submitContactForm } from '@/services/contactService';
import { contactSchema, type ContactFormValues } from '../contactSchema';

type SubmitStatus = 'idle' | 'success' | 'error';

export function ContactForm() {
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus('idle');
    try {
      await submitContactForm(values);
      reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  });

  // Success state replaces the form with a confirmation.
  if (status === 'success') {
    return (
      <Card className="p-8 text-center sm:p-12">
        <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-2xl font-bold text-ink">Message sent</h2>
        <p className="mt-2 text-ink-500">
          Thanks for reaching out — our team will get back to you within one
          business day.
        </p>
        <Button
          className="mt-8"
          variant="outline"
          onClick={() => setStatus('idle')}
        >
          Send another message
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-6 sm:p-8">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Full name"
            placeholder="Jane Doe"
            autoComplete="name"
            error={errors.fullName?.message}
            {...register('fullName')}
          />
          <Input
            label="Company"
            placeholder="Acme Inc."
            autoComplete="organization"
            error={errors.company?.message}
            {...register('company')}
          />
        </div>

        <Input
          label="Work email"
          type="email"
          placeholder="jane@company.com"
          autoComplete="email"
          error={errors.email?.message}
          {...register('email')}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <Select
            label="Service interested"
            options={SERVICE_OPTIONS}
            placeholder="Select a service"
            error={errors.service?.message}
            {...register('service')}
          />
          <Select
            label="Estimated budget"
            options={BUDGET_OPTIONS}
            placeholder="Select a range"
            error={errors.budget?.message}
            {...register('budget')}
          />
        </div>

        <TextArea
          label="Project details"
          placeholder="Tell us about your project, goals, and timeline…"
          error={errors.message?.message}
          {...register('message')}
        />

        {/* Error banner */}
        {status === 'error' && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            Something went wrong sending your message. Please try again.
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          fullWidth
          disabled={isSubmitting}
          leftIcon={
            isSubmitting ? (
              <Spinner size="sm" className="border-white/40 border-t-white" />
            ) : (
              <Send className="h-4 w-4" />
            )
          }
        >
          {isSubmitting ? 'Sending…' : 'Send Message'}
        </Button>

        <p className="text-center text-xs text-ink-500">
          By submitting, you agree to our{' '}
          <a href={ROUTES.HOME} className="text-primary-600 hover:underline">
            Privacy Policy
          </a>
          .
        </p>
      </form>
    </Card>
  );
}
