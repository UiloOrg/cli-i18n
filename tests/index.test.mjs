import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

import {
  CLI_DEFAULT_LOCALE,
  createCliI18n,
  createCliReporter,
  loadCliMessages,
  pickCliText,
  resolveCliLocale,
} from '../src/index.mjs';

const messages = {
  'zh-CN': {
    cli: {
      docs: {
        generated: '已生成 {component} 的 README',
        onlyZh: '仅中文',
      },
    },
  },
  'en-US': {
    cli: {
      docs: {
        generated: 'Generated README for {component}',
      },
    },
  },
};

test('默认输出英文', () => {
  assert.equal(resolveCliLocale({ argv: [], env: {} }), CLI_DEFAULT_LOCALE);
});

test('--lang 与 --lang= 可切换中文', () => {
  assert.equal(resolveCliLocale({ argv: ['--lang', 'zh-CN'], env: {} }), 'zh-CN');
  assert.equal(resolveCliLocale({ argv: ['--lang=zh-CN'], env: {} }), 'zh-CN');
});

test('环境变量归一化并按优先级生效', () => {
  assert.equal(resolveCliLocale({ argv: [], env: { LANG: 'zh_CN.UTF-8' } }), 'zh-CN');
  assert.equal(resolveCliLocale({ argv: [], env: { LANG: 'C' } }), 'en-US');
  assert.equal(
    resolveCliLocale({ argv: [], env: { UILO_LANG: 'zh-CN', LANG: 'en_US.UTF-8' } }),
    'zh-CN',
  );
});

test('显式未知语言报错', () => {
  assert.throws(
    () => resolveCliLocale({ argv: ['--lang', 'fr-FR'], env: {} }),
    /Unsupported locale: fr-FR/,
  );
});

test('默认英文并支持 ICU 参数', () => {
  const i18n = createCliI18n({ messages, argv: [], env: {} });
  assert.equal(i18n.locale, 'en-US');
  assert.equal(
    i18n.format('cli.docs.generated', { component: 'UButton' }),
    'Generated README for UButton',
  );
});

test('英文缺失时回退中文源', () => {
  const i18n = createCliI18n({ messages, argv: ['--lang', 'en-US'], env: {} });
  assert.equal(i18n.format('cli.docs.onlyZh'), '仅中文');
});

test('pickCliText 默认取英文，缺失回退中文', () => {
  assert.equal(pickCliText({ 'zh-CN': '中文', 'en-US': 'English' }, 'en-US'), 'English');
  assert.equal(pickCliText({ 'zh-CN': '中文' }, 'en-US'), '中文');
});

test('文本与 JSON 输出都带稳定 code', () => {
  const i18n = createCliI18n({ messages, argv: [], env: {} });
  const logs = [];
  const errors = [];
  const reporter = createCliReporter({
    i18n,
    stdout: { log: (line) => logs.push(line) },
    stderr: { error: (line) => errors.push(line) },
  });
  reporter.success('cli.docs.generated', { component: 'UButton' });
  reporter.error('cli.docs.generated', { component: 'UButton' });
  assert.equal(logs[0], 'Generated README for UButton');
  assert.equal(errors[0], '[error] Generated README for UButton');

  const jsonLogs = [];
  const jsonReporter = createCliReporter({
    i18n,
    json: true,
    stdout: { log: (line) => jsonLogs.push(line) },
    stderr: { error: (line) => jsonLogs.push(line) },
  });
  jsonReporter.warn('cli.docs.generated', { component: 'UButton' }, { component: 'UButton' });
  assert.deepEqual(JSON.parse(jsonLogs[0]), {
    level: 'warn',
    code: 'cli.docs.generated',
    message: 'Generated README for UButton',
    data: { component: 'UButton' },
  });
});

test('按语言包目录合并', async () => {
  const root = await mkdtemp(join(tmpdir(), 'uilo-cli-i18n-'));
  try {
    const first = join(root, 'first');
    const second = join(root, 'second');
    await mkdir(first, { recursive: true });
    await mkdir(second, { recursive: true });
    await writeFile(join(first, 'en-US.json'), JSON.stringify({ cli: { common: { ok: 'OK' } } }));
    await writeFile(
      join(second, 'en-US.json'),
      JSON.stringify({ cli: { docs: { generated: 'Generated' } } }),
    );
    const loaded = loadCliMessages([first, second], ['en-US']);
    assert.deepEqual(loaded['en-US'], {
      cli: { common: { ok: 'OK' }, docs: { generated: 'Generated' } },
    });
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
