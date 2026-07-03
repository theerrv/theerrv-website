/**
 * Select
 * ------
 * Purpose:
 *   Labelled dropdown, RHF-compatible via `forwardRef`. Options are passed as
 *   a string list; a disabled placeholder option is rendered first.
 *
 * Props:
 *   - label: visible field label.
 *   - options: selectable string values.
 *   - placeholder?: text for the empty first option (default 'Select…').
 *   - error?: validation message (red state + aria-invalid).
 *   - ...rest: native <select> attributes.
 */
import { forwardRef, useId, type SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: readonly string[];
  placeholder?: string;
  error?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    { label, options, placeholder = 'Select…', error, id, className, ...rest },
    ref,
  ) {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    const errorId = `${fieldId}-error`;

    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={fieldId} className="text-sm font-medium text-ink-700">
          {label}
        </label>
        <div className="relative">
          <select
            id={fieldId}
            ref={ref}
            defaultValue=""
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className={cn(
              'w-full appearance-none rounded-xl border bg-white px-4 py-2.5 pr-10 text-sm text-ink-800 shadow-sm transition-colors',
              'focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-200',
              error ? 'border-red-400' : 'border-black/10',
              className,
            )}
            {...rest}
          >
            <option value="" disabled>
              {placeholder}
            </option>
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
            aria-hidden="true"
          />
        </div>
        {error && (
          <p id={errorId} className="text-xs font-medium text-red-500">
            {error}
          </p>
        )}
      </div>
    );
  },
);
