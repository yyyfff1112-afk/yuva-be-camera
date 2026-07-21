import { Link } from 'react-router-dom';
import { Button, Card, CardDescription, CardHeader, CardTitle, ViewfinderFrame } from '@/components/ui';
import { useTranslation } from '@/hooks/useTranslation';
import type { ComponentType } from 'react';
import type { IconProps } from '@/icons';

export interface StagePlaceholderProps {
  /** Dot-notation translation key for the page title, e.g. "nav.camera". */
  titleKey: string;
  /** Dot-notation translation key for the explanatory copy. */
  descriptionKey: string;
  /** Human-readable label for the roadmap stage that implements this route,
   * e.g. "Master Prompt 02 — Professional Camera Engine". Intentionally not
   * translated: these are internal build-sequence labels, not UI copy. */
  stageLabel: string;
  icon: ComponentType<IconProps>;
}

/**
 * Honest "not built yet" state for routes whose underlying engine (camera,
 * gallery, editor, filters, projects) is reserved for a later Master
 * Prompt. Renders a real route with real navigation and real copy — it
 * never simulates the feature it stands in for, per the "no placeholder
 * business logic" rule that governs every reserved folder in this repo.
 */
export function StagePlaceholder({
  titleKey,
  descriptionKey,
  stageLabel,
  icon: Icon,
}: StagePlaceholderProps) {
  const { t } = useTranslation();

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center gap-6 py-16 text-center">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <ViewfinderFrame active />
        <Icon className="h-8 w-8 text-[var(--color-text-primary)]" />
      </div>

      <div>
        <h1 className="font-display text-3xl text-[var(--color-text-primary)]">
          {t(titleKey)}
        </h1>
        <p className="mt-2 text-[var(--color-text-secondary)]">{t(descriptionKey)}</p>
      </div>

      <Card className="w-full text-start">
        <CardHeader>
          <CardTitle className="text-base">{t('placeholder.roadmapTitle')}</CardTitle>
          <CardDescription>{stageLabel}</CardDescription>
        </CardHeader>
      </Card>

      <Link to="/">
        <Button variant="secondary">{t('nav.home')}</Button>
      </Link>
    </div>
  );
}
