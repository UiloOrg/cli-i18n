# CLI 多语言环境适配

用于命令行工具的环境层多语言适配：解析 `--lang` 与环境变量、加载本地语言包，并把 locale 交给 `@uilo/i18n` 核心格式化。

## 使用

```js
import { createCliI18n } from '@uilo/cli-i18n';

const i18n = createCliI18n({ messages, argv: process.argv.slice(2) });
console.log(i18n.format('cli.docs.generated', { component: 'UButton' }));
```

- 默认语言 `en-US`，源语言 `zh-CN`，缺失英文回退中文。
- 优先级：`--lang` > `UILO_LANG` > `LC_ALL` / `LANG` > `en-US`。
- 本包不包含格式化实现，格式化与 ICU 由 `@uilo/i18n` 提供。
