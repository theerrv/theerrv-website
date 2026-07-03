/**
 * JobCard
 * -------
 * Purpose:
 *   A single open role row on the Careers page.
 *
 * Props:
 *   - job: the JobOpening to render.
 *
 * Responsibilities:
 *   - Show title, department/type/location meta, and an apply action.
 *
 * Developer notes:
 *   - "Apply" currently routes to the Contact page. When an ATS is wired up
 *     (future API), swap `to` for the role's application URL.
 */
import { MapPin, Building2, ArrowRight } from 'lucide-react';
import { Badge, Button, Card } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import type { JobOpening } from '@/types';

interface JobCardProps {
  job: JobOpening;
}

export function JobCard({ job }: JobCardProps) {
  return (
    <Card
      hoverable
      className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg font-semibold text-ink">{job.title}</h3>
          <Badge variant="primary">{job.type}</Badge>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-500">
          <span className="inline-flex items-center gap-1.5">
            <Building2 className="h-4 w-4" aria-hidden="true" />
            {job.department}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {job.location}
          </span>
        </div>
      </div>

      <Button
        to={ROUTES.CONTACT}
        variant="outline"
        rightIcon={<ArrowRight className="h-4 w-4" />}
        className="shrink-0"
      >
        Apply
      </Button>
    </Card>
  );
}
