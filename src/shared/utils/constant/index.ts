import z from 'zod';

export const LocaleTypeEnum = z.enum(['en-US', 'ru-RU', 'tk-TM']);

export const LOCALE_CONFIG = 'menzil.locale';
export const DEFAULT_LOCALE = 'tk-TM';
export const TOKEN_HEADER = 'menzil-admin-token';

export type LocaleType = z.infer<typeof LocaleTypeEnum>;
