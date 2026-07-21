import { EditorIcon } from '@/icons';
import { StagePlaceholder } from '@/components/StagePlaceholder';

export function EditorPage() {
  return (
    <StagePlaceholder
      titleKey="nav.editor"
      descriptionKey="placeholder.editor.description"
      stageLabel="Master Prompt 04 — Professional Photo Editor"
      icon={EditorIcon}
    />
  );
}
