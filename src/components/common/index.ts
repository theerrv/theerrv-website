/**
 * Barrel export for `components/common`.
 *
 * Purpose:
 *   Lets features import primitives from one path:
 *     import { Button, Card, SectionTitle } from '@/components/common';
 *   instead of six separate deep imports. Keeps import blocks short and makes
 *   moving a file a one-line change here.
 */
export { Button } from './Button/Button';
export type { ButtonVariant, ButtonSize } from './Button/Button';
export { Badge } from './Badge/Badge';
export type { BadgeVariant } from './Badge/Badge';
export { Card } from './Card/Card';
export { Container } from './Container/Container';
export { SectionTitle } from './SectionTitle/SectionTitle';
export { Loader } from './Loader/Loader';
export { Reveal } from './Reveal/Reveal';
export { PageTransition } from './PageTransition/PageTransition';
export { ScrollToTop } from './ScrollToTop/ScrollToTop';
export { ErrorBoundary } from './ErrorBoundary/ErrorBoundary';
export { Seo } from './Seo/Seo';
export { PageHero } from './PageHero/PageHero';
export { CTASection } from './CTASection/CTASection';
export { FeatureCard } from './FeatureCard/FeatureCard';
export { Section } from './Section/Section';
