/**
 * NotFoundPage (404)
 * ------------------
 * Purpose:
 *   Catch-all page for unmatched routes. Gives users a branded, friendly dead
 *   end with a clear path back into the site instead of a blank screen.
 *
 * Route: '*' (wildcard — must be the LAST route in the config).
 *
 * Responsibilities:
 *   - Communicate the error and offer recovery links (Home + Contact).
 */
import { Home, ArrowRight } from 'lucide-react';
import { Container, SectionTitle, Button, Seo } from '@/components/common';
import { ROUTES } from '@/constants/routes';

export function NotFoundPage() {
  return (
    <Container as="section" className="flex min-h-[70vh] items-center py-24">
      <Seo
        title="Page Not Found"
        description="The page you're looking for doesn't exist or may have been moved."
        path="/404"
      />
      <div className="mx-auto flex flex-col items-center text-center">
        <span
          aria-hidden="true"
          className="text-gradient text-8xl font-black tracking-tighter sm:text-9xl"
        >
          404
        </span>

        <SectionTitle
          className="mt-4"
          title="This page took a different path"
          subtitle="The page you're looking for doesn't exist or may have been moved. Let's get you back on track."
        />

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button to={ROUTES.HOME} leftIcon={<Home className="h-4 w-4" />}>
            Back to Home
          </Button>
          <Button
            to={ROUTES.CONTACT}
            variant="outline"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Contact Us
          </Button>
        </div>
      </div>
    </Container>
  );
}
