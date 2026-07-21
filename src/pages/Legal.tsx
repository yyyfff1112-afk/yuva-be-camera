import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui';
import { useTranslation } from '@/hooks/useTranslation';

export function LegalPage() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 py-12">
      <div>
        <h1 className="font-display text-3xl text-[var(--color-text-primary)]">
          {t('legal.title')}
        </h1>
        <p className="mt-2 text-[var(--color-text-secondary)]">{t('legal.disclaimer')}</p>
      </div>

      <Card id="privacy">
        <CardHeader>
          <CardTitle className="text-base">{t('legal.privacy.title')}</CardTitle>
          <CardDescription>{t('legal.privacy.body')}</CardDescription>
        </CardHeader>
      </Card>

      <Card id="terms">
        <CardHeader>
          <CardTitle className="text-base">{t('legal.terms.title')}</CardTitle>
          <CardDescription>{t('legal.terms.body')}</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}
