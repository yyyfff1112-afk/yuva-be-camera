import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui';
import { useTranslation } from '@/hooks/useTranslation';

const FAQ_KEYS = ['gettingStarted', 'offline', 'languages', 'support'] as const;

export function HelpPage() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 py-12">
      <div>
        <h1 className="font-display text-3xl text-[var(--color-text-primary)]">
          {t('nav.help')}
        </h1>
        <p className="mt-2 text-[var(--color-text-secondary)]">{t('help.intro')}</p>
      </div>

      <div className="flex flex-col gap-4">
        {FAQ_KEYS.map((key) => (
          <Card key={key}>
            <CardHeader>
              <CardTitle className="text-base">{t(`help.faq.${key}.question`)}</CardTitle>
              <CardDescription>{t(`help.faq.${key}.answer`)}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
