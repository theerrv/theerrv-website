/**
 * Footer
 * ------
 * Purpose:
 *   App-wide site footer rendered once in Layout. Light, clean layout inspired
 *   by an institutional footer: brand + socials on the left, a Contact column,
 *   and a Quick Links column, with a hairline divider above a legal bottom bar.
 *
 * Props: none — content comes from constants (SITE, SOCIAL_LINKS, NAV_ITEMS).
 *
 * Responsibilities:
 *   - Present secondary navigation and contact info on a light surface.
 *   - Auto-update the copyright year from SITE.copyrightYear.
 *
 * Style notes:
 *   - Light `surface-muted` background separates the footer from page content.
 *   - Headings use deep-navy `ink`; links use muted `ink` greys that warm to
 *     the brand `primary` on hover. Contact glyphs use the brand accent colour.
 *
 * Developer notes:
 *   - Legal pages (Privacy / Terms) point at Home until those routes exist —
 *     wire them to real ROUTES when added.
 */
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Mail, Phone, MessageCircle } from 'lucide-react';
import { Container } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { SITE, SOCIAL_LINKS } from '@/constants/site';
import { useVisibleNavItems } from '@/hooks';
import { Logo } from '../Logo/Logo';

export function Footer() {
  const currentYear = Math.max(SITE.copyrightYear, new Date().getFullYear());
  const navItems = useVisibleNavItems();

  // Shared link styling for the two lower columns (muted navy → brand on hover).
  const linkClass =
    'text-ink-600 transition-colors hover:text-primary-600 focus-visible:text-primary-600';

  return (
    <footer className="mt-24 bg-surface-muted text-ink-500">
      <Container as="div" className="py-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand + socials */}
          <div>
            <Logo variant="dark" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-500">
              {SITE.tagline}. We build scalable, secure digital solutions that
              turn technical excellence into measurable business growth.
            </p>
            <div className="mt-7 flex items-center gap-5">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="THEERRV on LinkedIn"
                className="text-ink-500 transition-colors hover:text-primary-600"
              >
                <Linkedin className="h-6 w-6" aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="THEERRV on Twitter"
                className="text-ink-500 transition-colors hover:text-primary-600"
              >
                <Twitter className="h-6 w-6" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                aria-label="Email THEERRV"
                className="text-ink-500 transition-colors hover:text-primary-600"
              >
                <Mail className="h-6 w-6" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h2 className="text-lg font-extrabold uppercase tracking-wide text-ink">
              Contact
            </h2>
            <address className="mt-6 space-y-2 text-sm not-italic leading-relaxed">
              <p className="font-semibold text-ink">{SITE.name}</p>
              <p>{SITE.location}</p>
            </address>
            <ul className="mt-6 space-y-4 text-sm">
              <li>
                <a
                  href={SITE.phoneHref}
                  className={`inline-flex items-center gap-3 ${linkClass}`}
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-primary-600"
                    aria-hidden="true"
                  />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className={`inline-flex items-center gap-3 ${linkClass}`}
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-primary-600"
                    aria-hidden="true"
                  />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-3 ${linkClass}`}
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-primary-600"
                    aria-hidden="true"
                  />
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h2 className="text-lg font-extrabold uppercase tracking-wide text-ink">
              Quick Links
            </h2>
            <ul className="mt-6 space-y-4 text-sm font-semibold">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-ink/10 pt-8 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {SITE.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to={ROUTES.HOME} className="hover:text-primary-600">
              Privacy Policy
            </Link>
            <Link to={ROUTES.HOME} className="hover:text-primary-600">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
