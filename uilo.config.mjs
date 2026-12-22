import { defineUiloConfig } from '@uilo/config/docs';
import { cli } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: cli,
  docs: {
    package: {
      title: { 'zh-CN': 'CLI 多语言适配', 'en-US': 'CLI i18n Adapter' },
      summary: {
        'zh-CN':
          '为命令行工具提供 --lang、环境变量与本地语言包适配，并接入 @uilo/i18n 格式化核心。',
        'en-US':
          'Adds --lang, environment-variable and local bundle support to CLI tools on top of the @uilo/i18n core.',
      },
      whenToUse: {
        'zh-CN': '编写需要多语言输出的命令行工具时使用。',
        'en-US': 'Use when building CLI tools that need localized output.',
      },
      kind: 'library',
      name: '@uilo/cli-i18n',
      slug: 'cli-i18n',
      siteId: 'cli',
      sitePath: 'packages/cli-i18n',
      category: { 'zh-CN': '测试与运行时', 'en-US': 'Testing & Runtime' },
      since: '0.1.0',
    },
  },
});
