import { getLocales } from 'expo-localization';
import { createInstance } from 'i18next';

import { en } from './locales/en';
import { es } from './locales/es';

export const SUPPORTED_LANGUAGES = ['es', 'en'] as const;

export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export const DEFAULT_LANGUAGE: Language = 'es';

const DATE_LOCALES: Record<Language, string> = {
  es: 'es-CO',
  en: 'en-US',
};

export const isSupportedLanguage = (value: string | null | undefined): value is Language =>
  (SUPPORTED_LANGUAGES as readonly (string | null | undefined)[]).includes(value);

export const resolveLanguage = (codes: readonly (string | null | undefined)[]): Language =>
  codes.find(isSupportedLanguage) ?? DEFAULT_LANGUAGE;

const detectLanguage = (): Language =>
  resolveLanguage(getLocales().map((locale) => locale.languageCode));

export const i18n = createInstance();

void i18n.init({
  resources: {
    es: { translation: es },
    en: { translation: en },
  },
  lng: detectLanguage(),
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: SUPPORTED_LANGUAGES,
  interpolation: { escapeValue: false },
  initAsync: false,
});

export const t = i18n.t.bind(i18n) as typeof i18n.t;

export const getLanguage = (): Language =>
  isSupportedLanguage(i18n.language) ? i18n.language : DEFAULT_LANGUAGE;

export const getDateLocale = (): string => DATE_LOCALES[getLanguage()];

export const changeLanguage = async (language: Language): Promise<void> => {
  await i18n.changeLanguage(language);
};
