import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui';
import { useTranslation } from '@/hooks/useTranslation';

const STACK = [
  'React 19 + TypeScript',
  'Vite',
  'Tailwind CSS',
  'Framer Motion',
  'Zustand',
  'TanStack Query',
];

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 py-12">
      <div>
        <h1 className="font-display text-3xl text-[var(--color-text-primary)]">
          {t('app.name')}
        </h1>
        <p className="mt-2 text-[var(--color-text-secondary)]">{t('about.tagline')}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t('about.organizationTitle')}</CardTitle>
          <CardDescription>YUVA DESIGN GROUP</CardDescription>
        </CardHeader>
        <CardHeader className="mb-0">
          <CardTitle className="text-base">{t('about.developerTitle')}</CardTitle>
          <CardDescription>Yousef Al Omour — Irbid, Jordan</CardDescription>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t('about.stackTitle')}</CardTitle>
          <CardDescription>{t('about.stackDescription')}</CardDescription>
        </CardHeader>
        <ul className="flex flex-wrap gap-2">
          {STACK.map((item) => (
            <li
              key={item}
              className="rounded-sm border border-[var(--color-border)] px-2.5 py-1 text-xs text-[var(--color-text-secondary)]"
            >
              {item}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
