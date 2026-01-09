# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

FaceCartoon 是一个基于 Next.js 的 AI 驱动角色创建器和视频生成器应用。用户可以上传照片，选择卡通身体模板，并使用 AI 生成动画视频。

## 常用命令

```bash
# 开发环境运行
npm run dev

# 生产环境构建
npm run build

# 生产环境运行
npm start

# 代码检查
npm run lint

# 代码格式化
npx prettier --write .
```

## 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **UI 组件**: Radix UI (用于基础组件如 Button)
- **图标**: Lucide React

## 项目架构

### 目录结构

```
FaceCartoon/
├── app/                          # Next.js App Router 页面
│   ├── layout.tsx               # 根布局 (定义 metadata 和全局字体)
│   ├── page.tsx                 # 首页 (产品展示、功能介绍、FAQ)
│   ├── error.tsx                # 错误处理页面
│   ├── not-found.tsx            # 404 页面
│   ├── globals.css              # 全局样式和 CSS 变量
│   ├── workspace/               # 工作区页面
│   ├── gallery/                 # 作品展示页面
│   └── pricing/                 # 定价页面
├── components/
│   ├── layout/                  # 布局相关组件
│   │   └── footer.tsx           # 页脚组件
│   ├── shared/                  # 共享组件
│   │   ├── section-header.tsx   # 区块标题组件
│   │   ├── feature-card.tsx     # 功能卡片组件
│   │   ├── page-header.tsx      # 页面头部组件
│   │   └── cta-section.tsx      # CTA 区块组件
│   ├── ui/                      # 可复用的基础 UI 组件
│   │   ├── button.tsx           # Button 组件 (使用 class-variance-authority)
│   │   └── card.tsx             # Card 组件系列
│   └── navbar.tsx               # 导航栏组件
├── data/                        # 数据文件
│   ├── homepage.ts              # 首页数据 (showcases, faqs)
│   ├── pricing.ts               # 定价页面数据 (plans, faqs)
│   └── gallery.ts               # 画廊数据 (characters, videos, templates)
├── types/                       # TypeScript 类型定义
│   └── index.ts                 # 全局类型定义
├── lib/
│   └── utils.ts                 # 工具函数 (cn 类名合并函数)
├── next.config.ts               # Next.js 配置 (ES Module)
├── tailwind.config.ts           # Tailwind 配置
├── tsconfig.json                # TypeScript 配置
└── .env.example                 # 环境变量示例
```

### 关键架构说明

**路径别名**: 项目使用 `@/*` 作为根目录的路径别名（在 tsconfig.json 中配置）

**CSS 变量系统**: 使用 HSL 颜色空间定义设计令牌，在 `globals.css` 中定义 `--primary`、`--muted` 等变量，支持亮色和暗色主题

**组件变体系统**: `components/ui/button.tsx` 使用 `class-variance-authority` 管理组件变体，这是项目 UI 组件的模式

**工具函数**: `lib/utils.ts` 导出 `cn()` 函数，使用 `clsx` 和 `tailwind-merge` 智能合并 Tailwind 类名

**客户端组件**: 使用 `"use client"` 指令标记需要客户端交互的组件（如 navbar.tsx 中的路由检测，workspace/page.tsx 中的状态管理）

**数据层**: 所有静态数据提取到 `data/` 目录，便于维护和管理

**类型安全**: `types/index.ts` 定义所有业务类型，确保类型安全

**无障碍性**: 所有表单元素都有正确的 `id` 和 `htmlFor` 关联，使用 ARIA 标签提升可访问性

### 页面路由

- `/` - 首页 (产品展示)
- `/workspace` - 工作区 (创建卡通角色) - 客户端组件
- `/gallery` - 作品展示
- `/pricing` - 定价页面

## 开发注意事项

### 组件使用规范

1. **布局组件** (`components/layout/`): 页面级布局元素，如 Footer
2. **共享组件** (`components/shared/`): 跨页面复用的业务组件
3. **UI 组件** (`components/ui/`): 基础 UI 元素，遵循 shadcn/ui 风格

### 数据管理

- 静态数据放在 `data/` 目录
- 类型定义放在 `types/` 目录
- 避免在组件中硬编码数据

### 无障碍性要求

- 所有表单元素必须有 `id` 属性
- `label` 必须使用 `htmlFor` 关联对应输入
- 按钮必须有描述性 `aria-label`
- 使用语义化 HTML 标签 (`article`, `section`, `aside`, `main`)

### TypeScript 规范

- 所有新组件必须定义 Props 类型
- 使用 `types/index.ts` 中定义的业务类型
- 启用 strict 模式，确保类型正确

### 新增页面流程

1. 在 `app/` 下创建页面目录和 `page.tsx`
2. 如需错误处理，在页面目录添加 `error.tsx`
3. 使用 `components/shared/` 中的可复用组件
4. 从 `data/` 导入所需数据
5. 使用 `components/layout/footer` 和 `components/navbar`

### 图片优化

- 使用 Next.js `Image` 组件
- 远程图片域名已在 `next.config.ts` 中配置
- 支持 AVIF 和 WebP 格式

### 性能优化

- Lucide React 图标已配置包导入优化
- 使用服务端组件作为默认
- 仅在必要时使用 `"use client"`
