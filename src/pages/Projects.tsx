import { ProjectsIcon } from '@/icons';
import { StagePlaceholder } from '@/components/StagePlaceholder';

export function ProjectsPage() {
  return (
    <StagePlaceholder
      titleKey="nav.projects"
      descriptionKey="placeholder.projects.description"
      stageLabel="Master Prompt 04 — Professional Photo Editor"
      icon={ProjectsIcon}
    />
  );
}
