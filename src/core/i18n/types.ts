import type { es } from './locales/es';

type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };

export type TranslationResource = Widen<typeof es>;
