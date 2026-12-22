# CLI i18n environment adapter

Environment-layer adapter for CLI tools: resolves `--lang` and environment variables, loads local locale files, and passes the locale to the `@uilo/i18n` core formatter.

## Usage

```js
import { createCliI18n } from '@uilo/cli-i18n';

const i18n = createCliI18n({ messages, argv: process.argv.slice(2) });
console.log(i18n.format('cli.docs.generated', { component: 'UButton' }));
```

- Default locale is `en-US`; source locale is `zh-CN`; missing English falls back to Chinese.
- Priority: `--lang` > `UILO_LANG` > `LC_ALL` / `LANG` > `en-US`.
- This package does not implement formatting or ICU; `@uilo/i18n` provides both.
