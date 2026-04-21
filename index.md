---
layout: home

hero:
  name: "Hermes Agent"
  text: "深度源码解析"
  tagline: 拆解 AI Agent 的工程实现 — 从核心循环到多平台网关，从工具系统到记忆引擎
  actions:
    - theme: brand
      text: 开始阅读
      link: /guide/chapter-01-intro
    - theme: alt
      text: 源码仓库
      link: https://github.com/NousResearch/hermes-agent

features:
  - icon: 🔄
    title: Agent 核心循环
    details: 深入 AIAgent 类的对话引擎，理解工具调用循环、迭代预算、重试策略和流式响应的完整实现
    link: /guide/chapter-02-agent-loop
  - icon: 🔧
    title: 工具系统
    details: 注册中心、自动发现、AST 扫描、工具集组合、终端/文件/Web/MCP/委托工具的工程实现
    link: /guide/chapter-03-tool-system
  - icon: 🧠
    title: 系统提示词工程
    details: 10+ 个上下文注入源、渐进式披露、模型适配指令、安全防线、Prompt Caching 降本 75%
    link: /guide/chapter-04-prompt-builder
  - icon: 💾
    title: 上下文与记忆
    details: 三区压缩策略、SQLite+FTS5 会话存储、多 Provider 记忆架构、MEMORY.md 持久化
    link: /guide/chapter-05-context-memory
  - icon: 📚
    title: 技能系统
    details: SKILL.md 格式、渐进式披露、自改善循环、Skills Hub 分发、技能守卫安全机制
    link: /guide/chapter-06-skills
  - icon: 🌐
    title: 多平台网关
    details: 适配器模式、Telegram/Discord/Slack/WhatsApp/飞书/企微全覆盖、会话隔离与路由
    link: /guide/chapter-07-gateway
  - icon: 🖥️
    title: TUI 双进程架构
    details: Ink/React 前端 + Python 后端，JSON-RPC over stdio，流式渲染与实时交互
    link: /guide/chapter-08-tui
  - icon: ⚡
    title: 子 Agent 并行
    details: 委托工具的隔离保证、批量并行执行、中断传播、凭证覆盖
    link: /guide/chapter-09-subagent
  - icon: 🤖
    title: 多模型适配
    details: NormalizedResponse 统一格式、Anthropic/Gemini/Bedrock/OpenAI 适配器、200+ 模型支持
    link: /guide/chapter-10-providers
---

## 这本书适合谁？

- **AI Agent 开发者** — 想要理解生产级 Agent 的工程实现，不只是 LangChain 的 API 调用
- **架构师** — 正在设计 Agent 系统，需要参考成熟的开源实现
- **贡献者** — 想要为 hermes-agent 贡献代码，需要深入理解源码
- **学习者** — 对 AI Agent 原理感兴趣，希望通过阅读真实源码来学习

## 为什么读这本书？

市面上大量 AI Agent 教程停留在"调用 OpenAI API + 工具调用"的层面。Hermes Agent 展示了一个**生产级、全功能**的 Agent 系统是什么样的：

- 40+ 种工具，覆盖终端、文件、Web、浏览器、MCP 协议
- 6 种终端后端（本地、Docker、Modal、SSH、Daytona、Singularity）
- 10+ 消息平台（Telegram、Discord、Slack、WhatsApp、Signal、Matrix、飞书、企微、钉钉...）
- 内置学习循环：技能创建 → 自改善 → 经验积累
- 完整的上下文管理：压缩、缓存、持久化记忆
- 子 Agent 并行执行与隔离

每个模块都有**详细的流程图**和**真实的代码片段**，帮你从"知道概念"到"理解实现"。

## 全景架构

```mermaid
graph TB
    subgraph 用户界面
        CLI["🖥️ CLI<br/>cli.py"]
        TUI["🎨 TUI<br/>ui-tui/ + tui_gateway/"]
        GW["🌐 Gateway<br/>gateway/run.py"]
    end

    subgraph 消息平台
        TG["Telegram"]
        DC["Discord"]
        SL["Slack"]
        WA["WhatsApp"]
        FE["飞书/企微/钉钉"]
        OT["Signal/Matrix/Email"]
    end

    subgraph Agent 核心
        AGENT["🤖 AIAgent<br/>run_agent.py"]
        PB["📝 Prompt Builder<br/>agent/prompt_builder.py"]
        CC["🗜️ Context Compressor<br/>agent/context_compressor.py"]
        MM["💾 Memory Manager<br/>agent/memory_manager.py"]
    end

    subgraph 工具系统
        REG["📋 Registry<br/>tools/registry.py"]
        TERM["💻 Terminal"]
        FILE["📄 File Ops"]
        WEB["🔍 Web Search"]
        MCP["🔌 MCP Client"]
        DEL["⚡ Delegate"]
        BR["🌐 Browser"]
    end

    subgraph 模型适配
        OA["OpenAI"]
        AN["Anthropic"]
        GM["Gemini"]
        BD["Bedrock"]
        OR["OpenRouter 200+"]
    end

    CLI --> AGENT
    TUI --> AGENT
    GW --> AGENT
    TG & DC & SL & WA & FE & OT --> GW

    AGENT --> PB
    AGENT --> CC
    AGENT --> MM
    AGENT --> REG

    REG --> TERM & FILE & WEB & MCP & DEL & BR
    AGENT --> OA & AN & GM & BD & OR
```
