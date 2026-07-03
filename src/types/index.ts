/**
 * Shared domain & UI types.
 *
 * Purpose:
 *   Cross-cutting TypeScript contracts used by data files and feature
 *   components. Feature-specific types live inside their feature folder;
 *   only genuinely shared shapes belong here.
 */
import type { ComponentType, SVGProps } from 'react';

/** A Lucide icon (or any icon rendered as an SVG component). */
export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

/** Generic content card used by "advantage"/"value"/"benefit" grids. */
export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: IconComponent;
}

/** A single service offering (Home + Services pages). */
export interface Service {
  id: string;
  title: string;
  /** Short value word, e.g. "Efficiency", "Agility". */
  valueTag: string;
  description: string;
  icon: IconComponent;
}

/** Lifecycle status of a portfolio project. */
export enum ProjectStatus {
  Live = 'Live',
  InProgress = 'In Progress',
  Completed = 'Completed',
  Prototype = 'Prototype',
}

/** A portfolio project card (placeholder data, easy to replace). */
export interface Project {
  id: string;
  name: string;
  industry: string;
  technologies: string[];
  description: string;
  results: string;
  status: ProjectStatus;
  /** Optional image URL; when absent the card renders a styled placeholder. */
  imageUrl?: string;
}

/** A job opening (Careers page). */
export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
}
