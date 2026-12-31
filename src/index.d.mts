import type { MessageParams, MessageTree } from '@uilo/i18n';

export const CLI_SOURCE_LOCALE: string;
export const CLI_DEFAULT_LOCALE: string;
export const CLI_LOCALES: string[];

type CliTextMap = Record<string, string | undefined>;

export type CliText = string | CliTextMap;

export interface CliI18nConfig {
  source?: string;
  default?: string;
  locales?: string[];
  dir?: string;
}

export interface ResolvedCliI18nConfig {
  sourceLocale: string;
  defaultLocale: string;
  locales: string[];
  dir: string;
}

export interface CliI18nOptions {
  messages: Record<string, MessageTree>;
  argv?: string[];
  env?: Record<string, string | undefined>;
  available?: string[];
  defaultLocale?: string;
  sourceLocale?: string;
}

export interface CliI18n {
  readonly locale: string;
  readonly available: string[];
  format(key: string, params?: MessageParams): string;
}

export interface CliReporterOptions {
  i18n: CliI18n;
  json?: boolean;
  stdout?: Pick<Console, 'log'>;
  stderr?: Pick<Console, 'error'>;
}

export interface CliReporter {
  info(code: string, params?: MessageParams, data?: unknown): void;
  success(code: string, params?: MessageParams, data?: unknown): void;
  warn(code: string, params?: MessageParams, data?: unknown): void;
  error(code: string, params?: MessageParams, data?: unknown): void;
}

export declare const resolveCliLocale: (options?: {
  argv?: string[];
  env?: Record<string, string | undefined>;
  available?: string[];
  defaultLocale?: string;
}) => string;
export declare const resolveCliI18nConfig: (config?: CliI18nConfig) => ResolvedCliI18nConfig;
export declare const createCliI18n: (options: CliI18nOptions) => CliI18n;
export declare const pickCliText: (
  value: CliText | undefined,
  locale: string,
  fallback?: string,
) => string;
export declare const createCliReporter: (options: CliReporterOptions) => CliReporter;
export declare const loadCliMessages: (
  dirs: string[],
  locales?: string[],
) => Record<string, MessageTree>;
