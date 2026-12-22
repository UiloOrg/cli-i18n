# @uilo/cli-i18n — 子项目规则

> 本文件只写本仓差异与强制红线，不复制通用规则。

## 差异

- 定位：CLI 环境多语言适配，负责 locale 解析、语言包加载与 `@uilo/i18n` 格式化核心接入。
- 命令：`pnpm install`、`pnpm test`、`pnpm lint`、`pnpm format:check`、`pnpm test:rules`、`pnpm ci`

## 强制红线

- 格式化与 ICU 能力复用 `@uilo/i18n`，本包不复制格式化实现。
- 语言优先级保持 `--lang` > `UILO_LANG` > `LC_ALL` / `LANG` > `en-US`；用户可见输出不得硬编码中英文。
