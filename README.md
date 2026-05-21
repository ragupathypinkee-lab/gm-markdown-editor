# Markdown Editor

一个类似 Typora 的所见即所得（WYSIWYG）Markdown 编辑器，基于 React + Milkdown 构建，支持 Web 和 Electron 桌面端。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/react-19-61DAFB.svg)
![TypeScript](https://img.shields.io/badge/typescript-5.8-3178C6.svg)

## 特性

- 📝 **WYSIWYG 编辑** - 输入 Markdown 语法即时渲染为格式化文本
- 🎨 **精美主题** - 内置亮/暗双色主题，支持自定义 CSS 变量
- 📊 **GFM 支持** - 表格、任务列表、删除线等 GitHub Flavored Markdown 扩展
- 💻 **代码高亮** - 基于 Prism.js 的语法高亮支持
- ⌨️ **快捷键** - 支持常用 Markdown 快捷键（Ctrl+B/I/K/S/O）
- 📁 **文件操作** - 打开、编辑、保存 Markdown 文件
- 🌐 **跨平台** - Web 浏览器 + Electron 桌面端（开发中）

## 技术栈

| 层级 | 技术选型 |
|------|----------|
| 编辑引擎 | [Milkdown](https://milkdown.dev/) (ProseMirror + Remark) |
| UI 框架 | React 19 + TypeScript |
| 构建工具 | Vite 6 |
| 样式方案 | Tailwind CSS 3 |
| 状态管理 | Zustand |
| 包管理 | pnpm + Turborepo |

## 快速开始

### 环境要求

- Node.js >= 20
- pnpm >= 9

### 安装依赖

```bash
# 克隆项目后进入目录
cd markdown-editor

# 安装依赖
pnpm install
```

### 启动开发服务器

```bash
# 启动 Web 应用
pnpm dev
```

应用将在 http://localhost:3000 启动

### 构建生产版本

```bash
# 构建所有包
pnpm build

# 仅构建 Web 应用
cd apps/web && pnpm build
```

## 项目结构

```
markdown-editor/
├── packages/
│   ├── core/              # 编辑器核心包
│   │   ├── src/
│   │   │   ├── editor.ts      # Milkdown 编辑器封装
│   │   │   ├── filesystem.ts  # 文件系统抽象层
│   │   │   └── index.ts
│   │   └── package.json
│   │
│   └── react/             # React 组件包
│       ├── src/
│       │   ├── components/
│       │   │   ├── Editor/      # 主编辑器组件
│       │   │   ├── Toolbar/     # 工具栏
│       │   │   └── StatusBar/   # 状态栏
│       │   ├── stores/
│       │   │   └── editorStore.ts  # Zustand 状态管理
│       │   └── index.ts
│       └── package.json
│
├── apps/
│   └── web/               # Web 应用入口
│       ├── src/
│       │   ├── App.tsx
│       │   ├── main.tsx
│       │   └── styles/
│       │       └── globals.css
│       └── package.json
│
├── package.json           # 根项目配置
├── pnpm-workspace.yaml    # pnpm 工作区配置
└── turbo.json             # Turborepo 配置
```

## 使用示例

### 基础使用

```tsx
import { MarkdownEditor, Toolbar, StatusBar } from '@md-editor/react'

function App() {
  return (
    <div className="editor-container">
      <Toolbar />
      <MarkdownEditor
        content="# Hello World\n\nStart writing..."
        onChange={(markdown) => console.log(markdown)}
      />
      <StatusBar />
    </div>
  )
}
```

### 自定义主题

```css
/* 在 globals.css 中覆盖 CSS 变量 */
:root {
  --editor-bg: #ffffff;
  --editor-fg: #1a1a2e;
  --editor-accent: #3b82f6;
  --editor-code-bg: #f1f5f9;
}

.dark {
  --editor-bg: #0f172a;
  --editor-fg: #e2e8f0;
  --editor-accent: #60a5fa;
  --editor-code-bg: #1e293b;
}
```

### 文件系统操作

```tsx
import { WebFileSystemAdapter } from '@md-editor/core'

const fs = new WebFileSystemAdapter()

// 打开文件
const result = await fs.openFilePicker([
  { name: 'Markdown', extensions: ['md', 'markdown'] }
])
if (result) {
  console.log(result.path, result.content)
}

// 保存文件
await fs.writeFile('/path/to/file.md', '# New Content')
```

## 支持的 Markdown 语法

### 基础语法

| 元素 | 语法 | 快捷键 |
|------|------|--------|
| 标题 | `# H1` `## H2` | Ctrl+1/2/3/4/5/6 |
| 粗体 | `**bold**` | Ctrl+B |
| 斜体 | `*italic*` | Ctrl+I |
| 删除线 | `~~strikethrough~~` | - |
| 链接 | `[text](url)` | Ctrl+K |
| 图片 | `![alt](url)` | - |
| 引用 | `> quote` | - |
| 代码 | `` `code` `` | - |
| 代码块 | ` ```lang ` | - |
| 分割线 | `---` | - |

### GFM 扩展

| 元素 | 语法 |
|------|------|
| 表格 | `\| col1 \| col2 \|` |
| 任务列表 | `- [x] task` |
| 自动链接 | `https://example.com` |

## 开发计划

- [x] Phase 1: 项目脚手架与核心编辑（MVP）
- [ ] Phase 2: Electron 桌面端
- [ ] Phase 3: 扩展功能（数学公式、Mermaid 图表、大纲导航）
- [ ] Phase 4: 体验优化（多标签页、分屏编辑、自动保存）
- [ ] Phase 5: 生态扩展（插件系统、云同步）

## 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交更改 (`git commit -m 'Add amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 创建 Pull Request

## 许可证

[MIT](LICENSE)

## 致谢

- [Milkdown](https://milkdown.dev/) - 强大的 WYSIWYG Markdown 编辑引擎
- [ProseMirror](https://prosemirror.net/) - 富文本编辑框架
- [Remark](https://remark.js.org/) - Markdown 处理器
- [Typora](https://typora.io/) - 产品体验参考
