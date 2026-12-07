import type { Project, ProjectStage } from '../types';

const CGI_FILENAME_REGEX = /\/c\d{2}-/i;
const WIP_FILENAME_REGEX =
  /(workers_|worker_|shaping_|split_|two_unfinished|unfinished_|craftsman_|p02-horn-positioning)/i;

/**
 * Classifies an individual image URL into one of the consultancy's three
 * explicit production stages:
 *   - "Concept Development (CGI)" for 3D architectural CGI renders (c02–c13)
 *   - "Work in Progress" for workshop moulds, armatures, and fabrication in progress
 *   - "Finished Piece" for completed physical artworks and studio sculptures
 */
export function classifyAssetStage(url?: string | null): ProjectStage {
  if (!url) return 'Finished Piece';
  if (CGI_FILENAME_REGEX.test(url)) return 'Concept Development (CGI)';
  if (WIP_FILENAME_REGEX.test(url)) return 'Work in Progress';
  return 'Finished Piece';
}

export function getProjectStage(project: Pick<Project, 'project_stage' | 'hero_image' | 'is_studio_cutout'>): ProjectStage {
  if (
    project.project_stage === 'Concept Development (CGI)' ||
    project.project_stage === 'Work in Progress' ||
    project.project_stage === 'Finished Piece'
  ) {
    return project.project_stage;
  }
  if (project.is_studio_cutout) return 'Finished Piece';
  return classifyAssetStage(project.hero_image);
}

export type ProjectDivision = 'Sculptures' | 'Murals' | 'Concept Developments';

export function getProjectDivision(
  project: Pick<Project, 'category' | 'project_stage' | 'hero_image' | 'is_studio_cutout'>
): ProjectDivision {
  if (
    getProjectStage(project) === 'Concept Development (CGI)' ||
    project.category === 'Concept Developments'
  ) {
    return 'Concept Developments';
  }
  if (project.category === 'Murals') {
    return 'Murals';
  }
  return 'Sculptures';
}

/**
 * Clean unboxed curatorial typography classes (Gagosian-inspired restraint, zero-pill/zero-box).
 */
export function stageToneClass(stage: ProjectStage, onDark = false): string {
  if (stage === 'Concept Development (CGI)') {
    return onDark ? 'text-[#D4AF5A]' : 'text-[#8F6B1E]';
  }
  if (stage === 'Work in Progress') {
    return onDark ? 'text-[#E3B574]' : 'text-[#9A5D1A]';
  }
  return onDark ? 'text-[#D8D0C4]' : 'text-[#1B4D38]';
}
