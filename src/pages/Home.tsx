import { Card, CardHeader, CardTitle, CardDescription, Button, ViewfinderFrame } from '@/components/ui';
import { useTranslation } from '@/hooks/useTranslation';

/**
 * Placeholder content only. The real Home experience (recent captures,
 * quick actions, project shortcuts) is implemented once the Camera and
 * Gallery engines exist — this page exists purely so the routing/theme/
 * design-system foundation has something real to render and verify.
 */
export function Home() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 py-12">
      <div className="relative">
        <ViewfinderFrame active className="p-8" />
        <div className="p-8 text-center">
          <h1 className="font-display text-4xl text-[var(--color-text-primary)]">
            {t('app.name')}
          </h1>
          <p className="mt-2 text-[var(--color-text-secondary)]">
            Foundation stage — architecture, theme, and localization are live.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Design system check</CardTitle>
          <CardDescription>
            This card, its typography, and the button below all read their colors from
            the semantic theme variables — flip the theme in the header to confirm.
          </CardDescription>
        </CardHeader>
        <Button variant="primary">{t('actions.confirm')}</Button>
      </Card>
    </div>
  );
}
