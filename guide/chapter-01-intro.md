---
title: 第一章 认识 Hermes Agent
---

# 第一章 认识 Hermes Agent

## 1.1 什么是 Hermes Agent

Hermes Agent 是由 Nous Research 开发的**自改善 AI 代理**（Self-improving AI Agent）。它不仅仅是一个聊天机器人，而是一个能够**持续学习、积累经验、并自动进化**的智能代理框架。

### 核心特性

| 特性 | 说明 |
|------|------|
| **Learning Loop（学习循环）** | 从每次交互中提取经验，自动转化为可复用的技能 |
| **Skills（技能系统）** | Markdown 格式的可分享技能包，支持 Hub 分发 |
| **Cross-Platform（跨平台）** | 统一接口接入 Telegram / Discord / Slack / WhatsApp / Signal / Matrix 等十余个平台 |
| **Multi-Model（多模型）** | 通过 OpenRouter 支持 200+ 模型，也可直连 Anthropic / Gemini / Bedrock / Ollama 等 |
| **TUI with Ink** | 基于 Node/Ink 的终端界面，提供图形化交互体验 |
| **Scheduled Automations** | 内置 Cron 调度器，支持自然语言定义定时任务 |
| **Subagent Delegation** | 子 Agent 隔离执行，支持并行批处理 |

```mermaid
graph TB
    subgraph HermesAgent["Hermes Agent 核心能力"]
        direction TB
        Learning["🔄 学习循环<br/>Experience → Skill"]
        Skills["📦 技能系统<br/>Markdown + Hub"]
        Multi["🤖 多模型<br/>200+ via OpenRouter"]
        Platform["🌐 跨平台<br/>10+ 消息平台"]
        TUI["💻 TUI 界面<br/>Node/Ink"]
        Cron["⏰ 定时任务<br/>自然语言调度"]
        SubAgent["🔀 子 Agent<br/>隔离并行执行"]
    end

    Learning --> Skills
    Skills --> Hub["agentskills.io Hub"]
    Multi --> Providers["Anthropic / Gemini<br/>Bedrock / Ollama / vLLM"]
    Platform --> Adapters["Telegram / Discord<br/>Slack / WhatsApp / Signal"]
    TUI --> JSONRPC["JSON-RPC over stdio"]
    Cron --> Scheduler["60s Tick Scheduler"]
    SubAgent --> Isolation["Context + Tool 隔离"]

    style HermesAgent fill:#e8f4f8,stroke:#2196F3,stroke-width:2px
    style Learning fill:#fff3e0,stroke:#FF9800
    style Skills fill:#e8f5e9,stroke:#4CAF50
    style Multi fill:#fce4ec,stroke:#E91E63
    style Platform fill:#e3f2fd,stroke:#2196F3
    style TUI fill:#f3e5f5,stroke:#9C27B0
    style Cron fill:#fff8e1,stroke:#FFC107
    style SubAgent fill:#e0f2f1,stroke:#009688
```

## 1.2 五分钟体验

### 安装

```bash
curl -fsSL https://raw.githubusercontent.com/NousResearch/hermes-agent/main/scripts/install.sh | bash
```

### 启动

```bash
# 启动交互式 TUI
hermes

# 查看可用模型
hermes model

# 切换模型
hermes model anthropic/claude-sonnet-4-20250514
```

### 常用命令速查

| 命令 | 功能 |
|------|------|
| `hermes` | 启动 TUI 交互界面 |
| `hermes model` | 列出可用模型 |
| `hermes gateway` | 启动消息网关 |
| `hermes skills list` | 列出已安装技能 |
| `hermes doctor` | 诊断环境配置 |
| `/help` | 在 TUI 中查看帮助 |
| `/reset` | 重置当前会话 |
| `/model <name>` | 在会话中切换模型 |
| `/skills` | 查看技能列表 |
| `/cron` | 管理定时任务 |

```mermaid
flowchart LR
    Install["curl install.sh<br/>| bash"] --> Run["hermes"]
    Run --> TUI["TUI 界面"]
    Run --> |"--gateway"| GW["Gateway 模式"]
    TUI --> Chat["💬 对话"]
    TUI --> Slash["/slash 命令"]
    GW --> Platforms["Telegram / Discord<br/>Slack / WhatsApp ..."]

    style Install fill:#e8f5e9,stroke:#4CAF50
    style Run fill:#e3f2fd,stroke:#2196F3
    style TUI fill:#f3e5f5,stroke:#9C27B0
    style GW fill:#fff3e0,stroke:#FF9800
```

## 1.3 项目全景图

### 目录结构

| 路径 | 说明 |
|------|------|
| `run_agent.py` | **核心入口** — AIAgent 类定义，主循环，工具调用编排 |
| `model_tools.py` | **工具编排层** — schema 收集、dispatch、类型转换、async bridging |
| `toolsets.py` | **工具集定义** — TOOLSETS 字典，组合/递归解析 |
| `cli.py` | **CLI 入口** — 命令行参数解析，Fire 集成 |
| `agent/` | **Agent 核心模块** — prompt_builder, context_engine, memory_manager 等 |
| `tools/` | **工具实现** — registry.py + 各工具实现文件 |
| `gateway/` | **消息网关** — run.py, platforms/, session.py |
| `ui-tui/` | **Ink 前端** — Node.js/TypeScript TUI 界面 |
| `tui_gateway/` | **TUI 后端** — Python JSON-RPC server |
| `hermes_cli/` | **CLI 命令** — commands.py, config.py, skin_engine.py 等 |
| `cron/` | **定时任务** — scheduler.py, jobs.py |
| `skills/` | **内置技能** — 按 category 组织的 SKILL.md |
| `tests/` | **测试套件** — 单元测试和集成测试 |

```mermaid
graph TB
    subgraph 核心层["核心层 (Core)"]
        run_agent["run_agent.py<br/>AIAgent 类"]
        model_tools["model_tools.py<br/>工具编排"]
        toolsets["toolsets.py<br/>工具集定义"]
    end

    subgraph Agent模块["agent/"]
        prompt_builder["prompt_builder.py<br/>提示词组装"]
        context_engine["context_engine.py<br/>上下文引擎"]
        context_compressor["context_compressor.py<br/>上下文压缩"]
        memory_manager["memory_manager.py<br/>记忆管理"]
        model_metadata["model_metadata.py<br/>模型元数据"]
        prompt_caching["prompt_caching.py<br/>提示词缓存"]
    end

    subgraph 工具层["tools/"]
        registry["registry.py<br/>注册中心"]
        terminal["terminal_tool.py"]
        file_tools["file_tools.py"]
        web_tools["web_tools.py"]
        delegate["delegate_tool.py"]
        browser["browser_tool.py"]
        mcp["mcp 相关工具"]
    end

    subgraph 接口层["Interface Layer"]
        cli["cli.py<br/>CLI 入口"]
        gateway["gateway/run.py<br/>消息网关"]
        tui["tui_gateway/server.py<br/>TUI 后端"]
        ink["ui-tui/<br/>Ink 前端"]
    end

    subgraph 基础设施["Infrastructure"]
        cron["cron/<br/>定时任务"]
        skills["skills/<br/>技能包"]
        hermes_cli["hermes_cli/<br/>CLI 命令"]
    end

    cli --> run_agent
    gateway --> run_agent
    tui --> run_agent
    run_agent --> model_tools
    run_agent --> prompt_builder
    run_agent --> context_engine
    run_agent --> memory_manager
    model_tools --> registry
    registry --> terminal
    registry --> file_tools
    registry --> web_tools
    registry --> delegate
    registry --> browser
    context_engine --> context_compressor
    prompt_builder --> prompt_caching

    style 核心层 fill:#e3f2fd,stroke:#1976D2
    style Agent模块 fill:#f3e5f5,stroke:#7B1FA2
    style 工具层 fill:#e8f5e9,stroke:#388E3C
    style 接口层 fill:#fff3e0,stroke:#F57C00
    style 基础设施 fill:#fce4ec,stroke:#C2185B
```

## 1.4 架构总览

### 请求处理流程

Hermes Agent 的架构遵循**管道式处理**模式：用户输入经过多个处理阶段，最终返回响应。

```mermaid
flowchart TD
    UserInput["👤 用户输入"] --> EntryRouter["入口路由"]

    subgraph EntryRouter["入口路由"]
        direction LR
        CLI["CLI<br/>cli.py"]
        Gateway["Gateway<br/>gateway/run.py"]
        TUI["TUI<br/>tui_gateway/server.py"]
    end

    EntryRouter --> AgentCore["AIAgent<br/>run_agent.py"]

    subgraph PromptAssembly["System Prompt 组装"]
        direction TB
        Soul["SOUL.md<br/>身份定义"]
        PlatformHints["Platform Hints<br/>平台提示"]
        HermesMD[".hermes.md<br/>项目上下文"]
        AgentsMD["AGENTS.md<br/>Agent 配置"]
        SkillsIndex["Skills Index<br/>技能索引"]
        Memory["Memory<br/>记忆上下文"]
        ModelGuidance["Model Guidance<br/>模型适配"]
    end

    AgentCore --> PromptAssembly
    PromptAssembly --> APICall["LLM API Call<br/>OpenAI 兼容接口"]

    APICall --> ToolCheck{"有工具调用?"}

    ToolCheck -->|是| ToolDispatch["工具分发<br/>model_tools.py"]
    ToolDispatch --> ToolRegistry["ToolRegistry<br/>tools/registry.py"]
    ToolRegistry --> ToolExec["工具执行<br/>tools/*.py"]
    ToolExec --> ResponseAssembly["响应组装"]
    ResponseAssembly --> APICall

    ToolCheck -->|否| ResponseAssembly["响应组装"]
    ResponseAssembly --> UserOutput["👤 返回用户"]

    style UserInput fill:#e3f2fd,stroke:#1976D2,stroke-width:2px
    style AgentCore fill:#fff3e0,stroke:#F57C00,stroke-width:2px
    style PromptAssembly fill:#f3e5f5,stroke:#7B1FA2,stroke-width:2px
    style APICall fill:#e8f5e9,stroke:#388E3C,stroke-width:2px
    style ToolDispatch fill:#fce4ec,stroke:#C2185B,stroke-width:2px
    style ToolRegistry fill:#e0f2f1,stroke:#00695C,stroke-width:2px
    style UserOutput fill:#e3f2fd,stroke:#1976D2,stroke-width:2px
```

### 模块依赖关系

```mermaid
graph BT
    subgraph 工具实现["工具实现层"]
        tools_impl["tools/*.py<br/>terminal / file / web / delegate / browser"]
    end

    subgraph 注册中心["注册层"]
        registry["tools/registry.py<br/>ToolRegistry Singleton"]
    end

    tools_impl -->|import & register| registry

    subgraph 编排层["编排层"]
        model_tools["model_tools.py<br/>handle_function_call()"]
    end

    registry -->|schema query| model_tools

    subgraph Agent核心["Agent 核心"]
        run_agent["run_agent.py<br/>AIAgent 类"]
        prompt_builder["agent/prompt_builder.py"]
        context_engine["agent/context_engine.py"]
        memory_mgr["agent/memory_manager.py"]
    end

    model_tools --> run_agent
    prompt_builder --> run_agent
    context_engine --> run_agent
    memory_mgr --> run_agent

    subgraph 入口["入口层"]
        cli["cli.py"]
        gateway_run["gateway/run.py"]
        tui_server["tui_gateway/server.py"]
    end

    run_agent --> cli
    run_agent --> gateway_run
    run_agent --> tui_server

    style 工具实现 fill:#e8f5e9,stroke:#388E3C
    style 注册中心 fill:#c8e6c9,stroke:#388E3C
    style 编排层 fill:#fff3e0,stroke:#F57C00
    style Agent核心 fill:#e3f2fd,stroke:#1976D2
    style 入口 fill:#f3e5f5,stroke:#7B1FA2
```

### 设计哲学

Hermes Agent 的架构遵循以下原则：

1. **Singleton Registry（单例注册）**：`ToolRegistry` 使用单例模式 + `threading.RLock` 保证线程安全
2. **Import-Time Registration（导入时注册）**：每个工具文件在模块级别调用 `registry.register()`，无需手动维护导入列表
3. **AST Discovery（AST 发现）**：`discover_builtin_tools()` 通过 AST 扫描自动发现工具，无需导入即可检测
4. **Progressive Disclosure（渐进式披露）**：技能索引只注入 Tier 1 元数据到 system prompt，减少 token 开销
5. **Pluggable Context（可插拔上下文引擎）**：`ContextEngine` 抽象基类支持第三方替换
6. **Cross-Platform Adapter（适配器模式）**：每个消息平台实现 `BasePlatformAdapter` 接口

---

> **下一章**：[第二章 Agent 核心循环](./chapter-02-agent-loop) — 深入 AIAgent 的主循环机制
