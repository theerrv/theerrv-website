/**
 * MobileDrawer
 * ------------
 * Purpose:
 *   The slide-in navigation panel for mobile/tablet. Opened by the Navbar
 *   hamburger. Contains the same nav links (active-highlighted) plus the CTA.
 *
 * Props:
 *   - isOpen: whether the drawer is visible.
 *   - onClose: called to request closing (backdrop click, close button, Esc,
 *     or after navigating).
 *
 * Responsibilities:
 *   - Animate in/out (Framer Motion + AnimatePresence).
 *   - Trap page scroll while open (useScrollLock).
 *   - Close on Escape and on backdrop click for good UX/a11y.
 *   - Close after a link is tapped (so the new page is visible).
 *
 * Developer notes:
 *   - Rendered through a React PORTAL into <body>. This is required for
 *     correctness, not cosmetics: the Navbar <header> applies `backdrop-blur`
 *     once the page is scrolled, and a non-`none` backdrop-filter makes an
 *     ancestor the *containing block* for its `position: fixed` descendants.
 *     If the drawer lived inside the header, its `fixed inset-0` would resolve
 *     against the 64px header box (not the viewport) after scrolling, so the
 *     overlay/panel would shrink to the header strip and the page would show
 *     through. Portalling to <body> keeps `fixed` relative to the viewport at
 *     all scroll positions.
 */
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import { Button } from '@/components/common';
import { NAV_ITEMS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { SITE } from '@/constants/site';
import { useScrollLock } from '@/hooks';
import { cn } from '@/utils/cn';
import { Logo } from '../Logo/Logo';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  useScrollLock(isOpen);

  // Close on Escape key while open.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 md:hidden"
          initial="closed"
          animate="open"
          exit="closed"
        >
          {/* Backdrop */}
          <motion.div
            variants={{ open: { opacity: 1 }, closed: { opacity: 0 } }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            variants={{
              open: { x: 0 },
              closed: { x: '100%' },
            }}
            transition={{
              type: 'tween',
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
              <Logo onClick={onClose} />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center rounded-lg p-2 text-ink-700 hover:bg-primary-50"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="flex flex-1 flex-col gap-1 px-4 py-6"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === ROUTES.HOME}
                  onClick={onClose}
                  className={({ isActive }) =>
                    cn(
                      'rounded-xl px-4 py-3 text-base font-medium transition-colors',
                      isActive
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-ink-700 hover:bg-white',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="border-t border-black/5 px-4 py-5">
              <Button to={ROUTES.CONTACT} fullWidth onClick={onClose}>
                Book Consultation
              </Button>
              <p className="mt-4 text-center text-xs text-ink-500">
                {SITE.tagline}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
