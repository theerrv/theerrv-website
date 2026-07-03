/**
 * Input
 * -----
 * Purpose:
 *   Labelled text input designed to plug directly into React Hook Form via
 *   `forwardRef` (so `{...register('field')}` works). Renders its own label
 *   and inline error, keeping form markup terse and consistent.
 *
 * Props:
 *   - label: visible field label (also drives the htmlFor/id association).
 *   - error?: validation message; when present the field turns red + sets
 *     aria-invalid for screen readers.
 *   - ...rest: any native <input> attributes (type, placeholder, autoComplete…).
 *
 * Responsibilities:
 *   - Accessible label/error wiring; visual states. No validation logic (that
 *     lives in the Zod schema).
 */
import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, error, id, className, ...rest },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-sm font-medium text-ink-700">
        {label}
      </label>
      <input
        id={inputId}
        ref={ref}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-ink-800 shadow-sm transition-colors placeholder:text-ink-500/60',
          'focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200',
          error ? 'border-red-400' : 'border-black/10',
          className,
        )}
        {...rest}
      />
      {error && (
        <p id={errorId} className="text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
});
