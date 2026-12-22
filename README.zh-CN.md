# CLI 多语言适配 @uilo/cli-i18n

[English](https://github.com/UiloOrg/cli-i18n/blob/main/README.md) | 简体中文

为命令行工具提供 --lang、环境变量与本地语言包适配，并接入 @uilo/i18n 格式化核心。

**何时使用**：编写需要多语言输出的命令行工具时使用。

- 分类：测试与运行时
- 起始版本：0.1.0
- 仓库：[UiloOrg/cli-i18n](https://github.com/UiloOrg/cli-i18n)
- 文档：[uiloorg.github.io/cli/zh-CN/packages/cli-i18n](https://uiloorg.github.io/cli/zh-CN/packages/cli-i18n)

## 安装

```bash
pnpm add @uilo/cli-i18n
```

# CLI 多语言环境适配

## 使用

```js
import { createCliI18n } from '@uilo/cli-i18n';

const i18n = createCliI18n({ messages, argv: process.argv.slice(2) });
console.log(i18n.format('cli.docs.generated', { component: 'UButton' }));
```

- 默认语言 `en-US`，源语言 `zh-CN`，缺失英文回退中文。
- 优先级：`--lang` > `UILO_LANG` > `LC_ALL` / `LANG` > `en-US`。
- 本包不包含格式化实现，格式化与 ICU 由 `@uilo/i18n` 提供。

## API

### 函数

#### `resolveCliLocale`

```ts
resolveCliLocale(options?: {
  argv?: string[];
  env?: Record<string, string | undefined>;
  available?: string[];
  defaultLocale?: string;
}): string
```

| 参数       | 类型                                                                                                                    | 默认值 | 说明 |
| ---------- | ----------------------------------------------------------------------------------------------------------------------- | ------ | ---- |
| `options?` | `{   argv?: string[];   env?: Record<string, string \| undefined>;   available?: string[];   defaultLocale?: string; }` | —      | —    |

**返回值**：`string`

#### `resolveCliI18nConfig`

```ts
resolveCliI18nConfig(config?: CliI18nConfig): ResolvedCliI18nConfig
```

| 参数      | 类型            | 默认值 | 说明 |
| --------- | --------------- | ------ | ---- |
| `config?` | `CliI18nConfig` | —      | —    |

**返回值**：`ResolvedCliI18nConfig`

#### `createCliI18n`

```ts
createCliI18n(options: CliI18nOptions): CliI18n
```

| 参数      | 类型             | 默认值 | 说明 |
| --------- | ---------------- | ------ | ---- |
| `options` | `CliI18nOptions` | —      | —    |

**返回值**：`CliI18n`

#### `pickCliText`

```ts
pickCliText(value: CliText | undefined, locale: string, fallback?: string): string
```

| 参数        | 类型                   | 默认值 | 说明 |
| ----------- | ---------------------- | ------ | ---- |
| `value`     | `CliText \| undefined` | —      | —    |
| `locale`    | `string`               | —      | —    |
| `fallback?` | `string`               | —      | —    |

**返回值**：`string`

#### `createCliReporter`

```ts
createCliReporter(options: CliReporterOptions): CliReporter
```

| 参数      | 类型                 | 默认值 | 说明 |
| --------- | -------------------- | ------ | ---- |
| `options` | `CliReporterOptions` | —      | —    |

**返回值**：`CliReporter`

#### `loadCliMessages`

```ts
loadCliMessages(dirs: string[], locales?: string[]): Record<string, MessageTree>
```

| 参数       | 类型       | 默认值 | 说明 |
| ---------- | ---------- | ------ | ---- |
| `dirs`     | `string[]` | —      | —    |
| `locales?` | `string[]` | —      | —    |

**返回值**：`Record<string, MessageTree>`

### 变量

| 变量                 | 类型       | 值  | 说明 |
| -------------------- | ---------- | --- | ---- |
| `CLI_SOURCE_LOCALE`  | `string`   | —   | —    |
| `CLI_DEFAULT_LOCALE` | `string`   | —   | —    |
| `CLI_LOCALES`        | `string[]` | —   | —    |

### 类型定义

#### `CliText`

```ts
string | Record<string, string | undefined>;
```

#### `CliI18nConfig`

| 字段       | 类型       | 默认值 | 说明 |
| ---------- | ---------- | ------ | ---- |
| `source?`  | `string`   | `—`    | —    |
| `default?` | `string`   | `—`    | —    |
| `locales?` | `string[]` | `—`    | —    |
| `dir?`     | `string`   | `—`    | —    |

#### `ResolvedCliI18nConfig`

| 字段            | 类型       | 默认值 | 说明 |
| --------------- | ---------- | ------ | ---- |
| `sourceLocale`  | `string`   | `—`    | —    |
| `defaultLocale` | `string`   | `—`    | —    |
| `locales`       | `string[]` | `—`    | —    |
| `dir`           | `string`   | `—`    | —    |

#### `CliI18nOptions`

| 字段             | 类型                                  | 默认值 | 说明 |
| ---------------- | ------------------------------------- | ------ | ---- |
| `messages`       | `Record<string, MessageTree>`         | `—`    | —    |
| `argv?`          | `string[]`                            | `—`    | —    |
| `env?`           | `Record<string, string \| undefined>` | `—`    | —    |
| `available?`     | `string[]`                            | `—`    | —    |
| `defaultLocale?` | `string`                              | `—`    | —    |
| `sourceLocale?`  | `string`                              | `—`    | —    |

#### `CliI18n`

| 字段        | 类型       | 默认值 | 说明 |
| ----------- | ---------- | ------ | ---- |
| `locale`    | `string`   | `—`    | —    |
| `available` | `string[]` | `—`    | —    |
| `format`    | `string`   | `—`    | —    |

#### `CliReporterOptions`

| 字段      | 类型                     | 默认值 | 说明 |
| --------- | ------------------------ | ------ | ---- |
| `i18n`    | `CliI18n`                | `—`    | —    |
| `json?`   | `boolean`                | `—`    | —    |
| `stdout?` | `Pick<Console, 'log'>`   | `—`    | —    |
| `stderr?` | `Pick<Console, 'error'>` | `—`    | —    |

#### `CliReporter`

| 字段      | 类型   | 默认值 | 说明 |
| --------- | ------ | ------ | ---- |
| `info`    | `void` | `—`    | —    |
| `success` | `void` | `—`    | —    |
| `warn`    | `void` | `—`    | —    |
| `error`   | `void` | `—`    | —    |
