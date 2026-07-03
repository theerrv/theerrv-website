/**
 * ProjectCard
 * -----------
 * Purpose:
 *   Displays a single portfolio project. Designed so every field is optional
 *   to fill and trivial to replace with real case-study data (or a CMS/API
 *   record) later.
 *
 * Props:
 *   - project: the Project to render.
 *
 * Responsibilities:
 *   - Render an image (or a branded placeholder when `imageUrl` is absent),
 *     status pill, industry, name, description, results, and tech chips.
 *
 * Developer notes:
 *   - Status → Badge variant mapping lives in `STATUS_VARIANT`; extend it if
 *     new ProjectStatus values are added.
 */
import { memo } from 'react';
import { ImageIcon, TrendingUp } from 'lucide-react';
import { Badge, Card } from '@/components/common';
import type { BadgeVariant } from '@/components/common';
import { type Project, ProjectStatus } from '@/types';

interface ProjectCardProps {
  project: Project;
}

/** Maps a project status to a Badge colour scheme. */
const STATUS_VARIANT: Record<ProjectStatus, BadgeVariant> = {
  [ProjectStatus.Live]: 'success',
  [ProjectStatus.InProgress]: 'primary',
  [ProjectStatus.Completed]: 'neutral',
  [ProjectStatus.Prototype]: 'accent',
};

export const ProjectCard = memo(function ProjectCard({
  project,
}: ProjectCardProps) {
  return (
    <Card hoverable className="flex h-full flex-col overflow-hidden">
      {/* Media */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-primary-50 via-white to-surface-muted">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={`${project.name} preview`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center"
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-[radial-gradient(theme(colors.primary.200)_1px,transparent_1px)] [background-size:20px_20px] opacity-50" />
            <ImageIcon className="h-10 w-10 text-primary-300" />
          </div>
        )}
        <span className="absolute left-4 top-4">
          <Badge variant={STATUS_VARIANT[project.status]}>
            {project.status}
          </Badge>
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary-600">
          {project.industry}
        </span>
        <h3 className="mt-1.5 text-lg font-semibold text-ink">
          {project.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">
          {project.description}
        </p>

        {/* Results highlight */}
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-surface-muted p-3">
          <TrendingUp
            className="mt-0.5 h-4 w-4 shrink-0 text-primary-600"
            aria-hidden="true"
          />
          <p className="text-sm font-medium text-ink-700">{project.results}</p>
        </div>

        {/* Tech chips */}
        <ul className="mt-4 flex flex-wrap gap-2 pt-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-black/5 bg-white px-2 py-1 text-xs font-medium text-ink-600"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
});
