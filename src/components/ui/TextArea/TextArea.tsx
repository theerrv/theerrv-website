/**
 * TextArea
 * --------
 * Purpose:
 *   Labelled multi-line input, RHF-compatible via `forwardRef`. Sibling to
 *   <Input> with matching styling/behaviour.
 *
 * Props:
 *   - label: visible field label.
 *   - error?: validation message (red state + aria-invalid).
 *   - ...rest: native <textarea> attributes (rows, placeholder…).
 */
import { forwardRef, useId, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  function TextArea({ label, error, id, className, rows = 5, ...rest }, ref) {
    const generatedId = useId();
    const fieldId = id ?? generatedId;
    const errorId = `${fieldId}-error`;

    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={fieldId} className="text-sm font-medium text-ink-700">
          {label}
        </label>
        <textarea
          id={fieldId}
          ref={ref}
          rows={rows}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            'w-full resize-y rounded-xl border bg-white px-4 py-2.5 text-sm text-ink-800 shadow-sm transition-colors placeholder:text-ink-500/60',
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
  },
);
