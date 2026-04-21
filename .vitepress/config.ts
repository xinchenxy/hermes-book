import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(
  defineConfig({
    base: '/hermes-book/',
    lang: 'zh-CN',
    title: 'Hermes Agent 深度解析',
    description: '源码级架构拆解，理解 AI Agent 的工程实现',
    head: [['link', { rel: 'icon', href: '/favicon.ico' }]],
    ignoreDeadLinks: true,
    themeConfig: {
      nav: [
        { text: '首页', link: '/' },
        { text: '开始阅读', link: '/guide/chapter-01-intro' },
        { text: '附录', link: '/appendix/source-map' },
        {
          text: '源码',
          link: 'https://github.com/NousResearch/hermes-agent',
        },
      ],
      sidebar: [
        {
          text: '指南',
          items: [
            { text: '第一章: 认识 Hermes Agent', link: '/guide/chapter-01-intro' },
            { text: '第二章: Agent 核心循环', link: '/guide/chapter-02-agent-loop' },
            { text: '第三章: 工具系统', link: '/guide/chapter-03-tool-system' },
            { text: '第四章: 系统提示词工程', link: '/guide/chapter-04-prompt-builder' },
            { text: '第五章: 上下文管理', link: '/guide/chapter-05-context-memory' },
            { text: '第六章: 技能系统', link: '/guide/chapter-06-skills' },
            { text: '第七章: 多平台消息网关', link: '/guide/chapter-07-gateway' },
            { text: '第八章: TUI 终端界面', link: '/guide/chapter-08-tui' },
            { text: '第九章: 子 Agent 与并行执行', link: '/guide/chapter-09-subagent' },
            { text: '第十章: 多模型适配', link: '/guide/chapter-10-providers' },
            { text: '第十一章: 配置与 Profile', link: '/guide/chapter-11-config' },
            { text: '第十二章: 定时任务与自动化', link: '/guide/chapter-12-cron' },
          ],
        },
        {
          text: '附录',
          items: [
            { text: '源码导航地图', link: '/appendix/source-map' },
            { text: '调试技巧', link: '/appendix/debugging' },
            { text: '测试策略', link: '/appendix/testing' },
            { text: '术语表', link: '/appendix/glossary' },
          ],
        },
      ],
      socialLinks: [
        { icon: 'github', link: 'https://github.com/NousResearch/hermes-agent' },
      ],
      search: {
        provider: 'local',
        options: {
          locales: {
            root: {
              translations: {
                button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
                modal: {
                  noResultsText: '无法找到相关结果',
                  resetButtonTitle: '清除查询条件',
                  footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
                },
              },
            },
          },
        },
      },
      footer: {
        message: '基于 MIT 许可发布',
        copyright: '© 2024-present Hermes Agent 社区',
      },
    },
  }),
)
