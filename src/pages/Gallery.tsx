import { GalleryIcon } from '@/icons';
import { StagePlaceholder } from '@/components/StagePlaceholder';

export function GalleryPage() {
  return (
    <StagePlaceholder
      titleKey="nav.gallery"
      descriptionKey="placeholder.gallery.description"
      stageLabel="Master Prompt 05 — Professional Gallery & User Experience"
      icon={GalleryIcon}
    />
  );
}
