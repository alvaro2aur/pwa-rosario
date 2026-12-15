import { en } from './en';
import { es } from './es';
import { pt } from './pt';
import type { Content, Lang } from './types';

export const content: Record<Lang, Content> = { es, en, pt };
export * from './types';
