import { FiltersIcon } from '@/icons';
import { StagePlaceholder } from '@/components/StagePlaceholder';

export function FiltersPage() {
  return (
    <StagePlaceholder
      titleKey="nav.filters"
      descriptionKey="placeholder.filters.description"
      stageLabel="Master Prompt 03 — AI Engine & Professional Filters"
      icon={FiltersIcon}
    />
  );
}
