/**
 * Footer
 * ------
 * Purpose:
 *   App-wide site footer rendered once in Layout. Contains the brand, a site
 *   map (driven by NAV_ITEMS), contact details, social + legal links, and the
 *   copyright line.
 *
 * Props: none — content comes from constants (SITE, SOCIAL_LINKS, NAV_ITEMS).
 *
 * Responsibilities:
 *   - Present secondary navigation and contact info on a dark surface.
 *   - Auto-update the copyright year range base from SITE.copyrightYear.
 *
 * Developer notes:
 *   - Legal pages (Privacy / Terms) are placeholders (href="#") until those
 *     routes exist — wire them to ROUTES when added.
 */
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Container } from '@/components/common';
import { NAV_ITEMS } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { SITE, SOCIAL_LINKS } from '@/constants/site';
import { Logo } from '../Logo/Logo';

export function Footer() {
  const currentYear = Math.max(SITE.copyrightYear, new Date().getFullYear());

  return (
    <footer className="mt-24 bg-ink text-white/80">
      <Container as="div" className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand + tagline */}
          <div className="lg:col-span-2">
            <Logo variant="light" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              {SITE.tagline}. We build scalable, secure digital solutions that
              turn technical excellence into measurable business growth.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="THEERRV on LinkedIn"
                className="rounded-full bg-white/10 p-2.5 transition-colors hover:bg-primary-600 hover:text-white"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="THEERRV on Twitter"
                className="rounded-full bg-white/10 p-2.5 transition-colors hover:bg-primary-600 hover:text-white"
              >
                <Twitter className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${SITE.email}`}
                aria-label="Email THEERRV"
                className="rounded-full bg-white/10 p-2.5 transition-colors hover:bg-primary-600 hover:text-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Site map */}
          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-white/60 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 text-white/60 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-2 text-white/60 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {SITE.phone}
                </a>
              </li>
              <li className="inline-flex items-start gap-2 text-white/60">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
                {SITE.location}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row">
          <p>
            © {currentYear} {SITE.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to={ROUTES.HOME} className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to={ROUTES.HOME} className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
