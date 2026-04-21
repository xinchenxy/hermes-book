# Hermes Agent 深度解析

> 源码级架构拆解，理解 AI Agent 的工程实现

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![VitePress](https://img.shields.io/badge/Powered%20by-VitePress-646cff.svg)](https://vitepress.dev)

一份系统性的 **[Hermes Agent](https://github.com/NousResearch/hermes-agent)** 源码解析文档。通过大量流程图和代码片段，深入拆解 AI Agent 的工程实现。

## 在线阅读

> **[https://xinchenxy.github.io/hermes-book/](https://xinchenxy.github.io/hermes-book/)**

## 这本书讲什么

Hermes Agent 是 [Nous Research](https://nousresearch.com) 开源的 self-improving AI agent，拥有完整的工具系统、多平台网关、技能系统和记忆引擎。这份文档逐模块拆解它的源码实现：

| 章节 | 内容 |
|------|------|
| [第一章](guide/chapter-01-intro.md) | 认识 Hermes Agent — 项目全景、架构总览 |
| [第二章](guide/chapter-02-agent-loop.md) | Agent 核心循环 — 对话引擎、迭代预算、重试策略 |
| [第三章](guide/chapter-03-tool-system.md) | 工具系统 — 注册中心、自动发现、6 大核心工具 |
| [第四章](guide/chapter-04-prompt-builder.md) | 系统提示词工程 — 10+ 注入源、Prompt Caching |
| [第五章](guide/chapter-05-context-memory.md) | 上下文管理 — 三区压缩、SQLite+FTS5、多 Provider 记忆 |
| [第六章](guide/chapter-06-skills.md) | 技能系统 — SKILL.md、渐进式披露、自改善循环 |
| [第七章](guide/chapter-07-gateway.md) | 多平台网关 — 适配器模式、10+ 消息平台 |
| [第八章](guide/chapter-08-tui.md) | TUI 终端界面 — Ink+Python 双进程架构 |
| [第九章](guide/chapter-09-subagent.md) | 子 Agent 并行 — 隔离保证、批量执行 |
| [第十章](guide/chapter-10-providers.md) | 多模型适配 — Provider 抽象层、200+ 模型 |
| [第十一章](guide/chapter-11-config.md) | 配置与 Profile — 多实例隔离、皮肤系统 |
| [第十二章](guide/chapter-12-cron.md) | 定时任务 — 调度器、作业投递 |

## 特色

- **流程图驱动** — 每章 2-4 个 Mermaid 流程图，可视化数据流和架构
- **代码级深度** — 引用真实源码文件和函数，不是概念性描述
- **实战导向** — 每个模块都有"如何扩展"小节
- **中文优先** — 中文撰写，技术术语保留英文

## 本地预览

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建静态站点
npm run build
```

## 贡献

欢迎贡献！你可以：

- 修正错误或不准确的描述
- 添加新的流程图或图表
- 翻译为其他语言
- 提出新的章节建议

## 许可

MIT License

## 相关链接

- [Hermes Agent 源码仓库](https://github.com/NousResearch/hermes-agent)
- [Hermes Agent 官方文档](https://hermes-agent.nousresearch.com/docs/)
- [Nous Research](https://nousresearch.com)
