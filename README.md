# CLI i18n Adapter @uilo/cli-i18n

English | [简体中文](https://github.com/UiloOrg/cli-i18n/blob/main/README.zh-CN.md)

Adds --lang, environment-variable and local bundle support to CLI tools on top of the @uilo/i18n core.

**When to use**：Use when building CLI tools that need localized output.

- Category: Testing & Runtime
- Since: 0.1.0
- Repository: [UiloOrg/cli-i18n](https://github.com/UiloOrg/cli-i18n)
- Documentation: [uiloorg.github.io/cli/packages/cli-i18n](https://uiloorg.github.io/cli/packages/cli-i18n)

## Install

```bash
pnpm add @uilo/cli-i18n
```

# CLI i18n environment adapter

## Usage

```js
import { createCliI18n } from '@uilo/cli-i18n';

const i18n = createCliI18n({ messages, argv: process.argv.slice(2) });
console.log(i18n.format('cli.docs.generated', { component: 'UButton' }));
```

- Default locale is `en-US`; source locale is `zh-CN`; missing English falls back to Chinese.
- Priority: `--lang` > `UILO_LANG` > `LC_ALL` / `LANG` > `en-US`.
- This package does not implement formatting or ICU; `@uilo/i18n` provides both.

## API

### Functions

#### `resolveCliLocale`

```ts
resolveCliLocale(options?: {
  argv?: string[];
  env?: Record<string, string | undefined>;
  available?: string[];
  defaultLocale?: string;
}): string
```

| Parameter  | Type                                                                                                                    | Default | Description |
| ---------- | ----------------------------------------------------------------------------------------------------------------------- | ------- | ----------- |
| `options?` | `{   argv?: string[];   env?: Record<string, string \| undefined>;   available?: string[];   defaultLocale?: string; }` | —       | —           |

**Returns**：`string`

#### `resolveCliI18nConfig`

```ts
resolveCliI18nConfig(config?: CliI18nConfig): ResolvedCliI18nConfig
```

| Parameter | Type            | Default | Description |
| --------- | --------------- | ------- | ----------- |
| `config?` | `CliI18nConfig` | —       | —           |

**Returns**：`ResolvedCliI18nConfig`

#### `createCliI18n`

```ts
createCliI18n(options: CliI18nOptions): CliI18n
```

| Parameter | Type             | Default | Description |
| --------- | ---------------- | ------- | ----------- |
| `options` | `CliI18nOptions` | —       | —           |

**Returns**：`CliI18n`

#### `pickCliText`

```ts
pickCliText(value: CliText | undefined, locale: string, fallback?: string): string
```

| Parameter   | Type                   | Default | Description |
| ----------- | ---------------------- | ------- | ----------- |
| `value`     | `CliText \| undefined` | —       | —           |
| `locale`    | `string`               | —       | —           |
| `fallback?` | `string`               | —       | —           |

**Returns**：`string`

#### `createCliReporter`

```ts
createCliReporter(options: CliReporterOptions): CliReporter
```

| Parameter | Type                 | Default | Description |
| --------- | -------------------- | ------- | ----------- |
| `options` | `CliReporterOptions` | —       | —           |

**Returns**：`CliReporter`

#### `loadCliMessages`

```ts
loadCliMessages(dirs: string[], locales?: string[]): Record<string, MessageTree>
```

| Parameter  | Type       | Default | Description |
| ---------- | ---------- | ------- | ----------- |
| `dirs`     | `string[]` | —       | —           |
| `locales?` | `string[]` | —       | —           |

**Returns**：`Record<string, MessageTree>`

### Variables

| Variable             | Type       | Value | Description |
| -------------------- | ---------- | ----- | ----------- |
| `CLI_SOURCE_LOCALE`  | `string`   | —     | —           |
| `CLI_DEFAULT_LOCALE` | `string`   | —     | —           |
| `CLI_LOCALES`        | `string[]` | —     | —           |

### Type definitions

#### `CliText`

```ts
string | Record<string, string | undefined>;
```

#### `CliI18nConfig`

| Field      | Type       | Default | Description |
| ---------- | ---------- | ------- | ----------- |
| `source?`  | `string`   | `—`     | —           |
| `default?` | `string`   | `—`     | —           |
| `locales?` | `string[]` | `—`     | —           |
| `dir?`     | `string`   | `—`     | —           |

#### `ResolvedCliI18nConfig`

| Field           | Type       | Default | Description |
| --------------- | ---------- | ------- | ----------- |
| `sourceLocale`  | `string`   | `—`     | —           |
| `defaultLocale` | `string`   | `—`     | —           |
| `locales`       | `string[]` | `—`     | —           |
| `dir`           | `string`   | `—`     | —           |

#### `CliI18nOptions`

| Field            | Type                                  | Default | Description |
| ---------------- | ------------------------------------- | ------- | ----------- |
| `messages`       | `Record<string, MessageTree>`         | `—`     | —           |
| `argv?`          | `string[]`                            | `—`     | —           |
| `env?`           | `Record<string, string \| undefined>` | `—`     | —           |
| `available?`     | `string[]`                            | `—`     | —           |
| `defaultLocale?` | `string`                              | `—`     | —           |
| `sourceLocale?`  | `string`                              | `—`     | —           |

#### `CliI18n`

| Field       | Type       | Default | Description |
| ----------- | ---------- | ------- | ----------- |
| `locale`    | `string`   | `—`     | —           |
| `available` | `string[]` | `—`     | —           |
| `format`    | `string`   | `—`     | —           |

#### `CliReporterOptions`

| Field     | Type                     | Default | Description |
| --------- | ------------------------ | ------- | ----------- |
| `i18n`    | `CliI18n`                | `—`     | —           |
| `json?`   | `boolean`                | `—`     | —           |
| `stdout?` | `Pick<Console, 'log'>`   | `—`     | —           |
| `stderr?` | `Pick<Console, 'error'>` | `—`     | —           |

#### `CliReporter`

| Field     | Type   | Default | Description |
| --------- | ------ | ------- | ----------- |
| `info`    | `void` | `—`     | —           |
| `success` | `void` | `—`     | —           |
| `warn`    | `void` | `—`     | —           |
| `error`   | `void` | `—`     | —           |
