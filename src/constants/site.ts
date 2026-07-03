/**
 * Site-wide constants.
 *
 * Purpose:
 *   Brand facts and contact details that appear across many components
 *   (Navbar, Footer, Contact page). Centralised so a phone number or email
 *   changes in one place.
 *
 * Developer notes:
 *   - Content values mirror the reference site. Update here to update the
 *     whole app.
 */
export const SITE = {
  name: 'THEERRV',
  tagline: 'DoMe for your vision',
  description:
    'We build scalable, secure digital solutions that align with your strategic goals.',
  /** Production origin — used to build canonical + OpenGraph URLs (SEO). */
  url: 'https://theerrv.com',
  /** Default social-share image (root-relative; lives in /public). */
  ogImage: '/logo.jpg',
  email: 'Theerrv@gmail.com',
  phone: '+91 63693 72124',
  phoneHref: 'tel:+916369372124',
  whatsappHref: 'https://wa.me/916369372124',
  location: 'Vellore, Tamil Nadu, India',
  businessHours: 'Mon – Fri: 09:00 – 18:00 IST',
  copyrightYear: 2026,
} as const;

/** External / social links. Kept separate so social handles are easy to swap. */
export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/company/theerrv',
  twitter: 'https://twitter.com/theerrv',
} as const;
