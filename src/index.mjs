import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { createI18nCore } from '@uilo/i18n';

export const CLI_SOURCE_LOCALE = 'zh-CN';
export const CLI_DEFAULT_LOCALE = 'en-US';
export const CLI_LOCALES = [CLI_DEFAULT_LOCALE, CLI_SOURCE_LOCALE];

const normalizeLocale = (raw = '') =>
  raw.trim().split('.')[0]?.split('@')[0]?.replace('_', '-') ?? '';

const readLangFlag = (argv) => {
  const index = argv.indexOf('--lang');
  if (index >= 0) return argv[index + 1] ?? '';
  const inline = argv.find((item) => item.startsWith('--lang='));
  return inline ? inline.slice('--lang='.length) : '';
};

export const resolveCliLocale = ({
  argv = process.argv.slice(2),
  env = process.env,
  available = CLI_LOCALES,
  defaultLocale = CLI_DEFAULT_LOCALE,
} = {}) => {
  const explicit = readLangFlag(argv);
  if (explicit) {
    const locale = normalizeLocale(explicit);
    if (!available.includes(locale)) {
      throw new Error(`Unsupported locale: ${explicit}. Available: ${available.join(', ')}`);
    }
    return locale;
  }
  for (const candidate of [env.UILO_LANG, env.LC_ALL, env.LANG]) {
    const locale = normalizeLocale(candidate);
    if (locale && available.includes(locale)) return locale;
  }
  return defaultLocale;
};

export const resolveCliI18nConfig = (config = {}) => {
  const sourceLocale = config.source ?? CLI_SOURCE_LOCALE;
  const defaultLocale = config.default ?? CLI_DEFAULT_LOCALE;
  const locales = config.locales ?? [sourceLocale, defaultLocale];
  return { sourceLocale, defaultLocale, locales, dir: config.dir ?? 'locales' };
};

export const createCliI18n = ({
  messages,
  argv = process.argv.slice(2),
  env = process.env,
  available,
  defaultLocale = CLI_DEFAULT_LOCALE,
  sourceLocale = CLI_SOURCE_LOCALE,
}) => {
  const resolvedAvailable = available ?? Object.keys(messages);
  const locale = resolveCliLocale({ argv, env, available: resolvedAvailable, defaultLocale });
  const core = createI18nCore({
    messages,
    locale,
    fallbackLocale: sourceLocale,
  });
  return {
    locale,
    available: resolvedAvailable,
    format: (key, params) => core.format(key, params),
  };
};

export const pickCliText = (value, locale, fallback = CLI_SOURCE_LOCALE) => {
  if (typeof value === 'string') return value;
  if (!value) return '';
  return value[locale] ?? value[fallback] ?? '';
};

const isPlainObject = (value) =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

const mergeMessages = (target, source) => {
  for (const [key, value] of Object.entries(source)) {
    if (isPlainObject(value) && isPlainObject(target[key])) {
      target[key] = mergeMessages(target[key], value);
    } else {
      target[key] = value;
    }
  }
  return target;
};

const writeLine = ({ level, message, json, code, data, stdout }, stderr) => {
  if (json) {
    stdout.log(JSON.stringify({ level, code, message, data }));
    return;
  }
  const line = level === 'info' ? message : `[${level}] ${message}`;
  if (level === 'error') stderr.error(line);
  else stdout.log(line);
};

export const createCliReporter = ({ i18n, json = false, stdout = console, stderr = console }) => {
  const emit = (level) => (code, params, data) => {
    writeLine({ level, message: i18n.format(code, params), json, code, data, stdout }, stderr);
  };
  return {
    info: emit('info'),
    success: emit('info'),
    warn: emit('warn'),
    error: emit('error'),
  };
};

export const loadCliMessages = (dirs, locales = CLI_LOCALES) => {
  const messages = {};
  for (const locale of locales) {
    messages[locale] = {};
    for (const dir of dirs) {
      const file = join(dir, `${locale}.json`);
      if (!existsSync(file)) continue;
      mergeMessages(messages[locale], JSON.parse(readFileSync(file, 'utf8')));
    }
  }
  return messages;
};
