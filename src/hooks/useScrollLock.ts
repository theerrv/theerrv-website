/**
 * useScrollLock
 * -------------
 * Purpose:
 *   Prevent the page behind a modal/drawer from scrolling while it is open.
 *   Without this, scrolling inside the mobile drawer bleeds through to the
 *   page underneath (a classic overlay bug).
 *
 * Usage:
 *   useScrollLock(isDrawerOpen);
 *
 * Params:
 *   - locked: when true, body scrolling is disabled; restored when false or on
 *     unmount.
 *
 * Developer notes:
 *   - Restores the ORIGINAL overflow value rather than blindly clearing it, so
 *     nested locks don't stomp each other.
 */
import { useEffect } from 'react';

export function useScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;

    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = original;
    };
  }, [locked]);
}
