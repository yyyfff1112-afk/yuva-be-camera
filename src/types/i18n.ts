export type LocaleCode = 'en' | 'ar';
export type TextDirection = 'ltr' | 'rtl';

export interface LocaleDefinition {
  code: LocaleCode;
  label: string;
  nativeLabel: string;
  direction: TextDirection;
}

export const SUPPORTED_LOCALES: readonly LocaleDefinition[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', direction: 'ltr' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', direction: 'rtl' },
] as const;

export const DEFAULT_LOCALE: LocaleCode = 'en';

/** Minimal recursive dictionary shape used by translation JSON files. */
export type TranslationDictionary = {
  [key: string]: string | TranslationDictionary;
};
