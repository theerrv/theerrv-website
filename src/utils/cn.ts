/**
 * cn — className combiner.
 *
 * Purpose:
 *   Merge conditional class names while resolving Tailwind conflicts. When two
 *   utilities target the same CSS property (e.g. `px-2` and `px-4`), the LAST
 *   one wins — which is what you want when a caller overrides a component's
 *   default padding via props.
 *
 * Example:
 *   cn('px-2 py-1', isLarge && 'px-4')  ->  'py-1 px-4'
 *
 * @param inputs - Any mix of strings, arrays, or conditional (falsey) values.
 * @returns A single, de-duplicated className string.
 */
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
