/**
 * ContactInfo
 * -----------
 * Purpose:
 *   The sidebar next to the contact form: quick contact methods and a map
 *   placeholder. Content is data-driven from `@/data/contact`.
 *
 * Responsibilities:
 *   - Render CONTACT_METHODS (linking where a href exists).
 *   - Show a lightweight, styled Google Map placeholder (swap for an embed
 *     later — no layout change required).
 */
import { MapPin } from 'lucide-react';
import { Card } from '@/components/common';
import { CONTACT_METHODS } from '@/data/contact';
import { SITE } from '@/constants/site';

export function ContactInfo() {
  return (
    <div className="flex flex-col gap-6">
      <ul className="grid gap-4 sm:grid-cols-2">
        {CONTACT_METHODS.map((method) => {
          const Icon = method.icon;
          const body = (
            <Card hoverable className="h-full p-5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-ink-500">
                {method.label}
              </p>
              <p className="mt-0.5 text-sm font-medium text-ink-800">
                {method.value}
              </p>
            </Card>
          );

          return (
            <li key={method.id} className="h-full">
              {method.href ? (
                <a
                  href={method.href}
                  target={method.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    method.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className="block h-full"
                >
                  {body}
                </a>
              ) : (
                body
              )}
            </li>
          );
        })}
      </ul>

      {/* Map placeholder */}
      <Card className="relative overflow-hidden">
        <div className="relative flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-primary-50 via-white to-surface-muted">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(theme(colors.primary.100)_1px,transparent_1px),linear-gradient(90deg,theme(colors.primary.100)_1px,transparent_1px)] [background-size:28px_28px] opacity-60"
          />
          <div className="relative flex flex-col items-center text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary-600 text-white shadow-card-hover">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </span>
            <p className="mt-3 text-sm font-medium text-ink-700">
              {SITE.location}
            </p>
            <p className="text-xs text-ink-500">Map embed placeholder</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
