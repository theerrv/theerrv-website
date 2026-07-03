/**
 * Logo
 * ----
 * Purpose:
 *   The THEERRV brand mark (image + wordmark) that links home. Shared by the
 *   Navbar and Footer so the brand is defined once.
 *
 * Props:
 *   - variant?: 'dark' (default, for light backgrounds) | 'light' (for the
 *     dark footer). Controls the wordmark text color.
 *   - className?: extra classes on the link.
 *   - onClick?: optional handler (e.g. close the mobile drawer on navigate).
 *
 * Responsibilities:
 *   - Render the logo + wordmark and route to Home.
 */
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { SITE } from '@/constants/site';
import { cn } from '@/utils/cn';
import logoUrl from '@/assets/logos/logo.jpg';

interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
  onClick?: () => void;
}

export function Logo({ variant = 'dark', className, onClick }: LogoProps) {
  return (
    <Link
      to={ROUTES.HOME}
      onClick={onClick}
      aria-label={`${SITE.name} — home`}
      className={cn('inline-flex items-center gap-2.5', className)}
    >
      <img
        src={logoUrl}
        alt=""
        width={32}
        height={32}
        className="h-8 w-8 rounded-md object-contain"
      />
      <span
        className={cn(
          'text-lg font-bold tracking-tight',
          variant === 'light' ? 'text-white' : 'text-ink',
        )}
      >
        {SITE.name}
      </span>
    </Link>
  );
}
