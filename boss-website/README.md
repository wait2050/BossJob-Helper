# Boss海投助手 — 官方网站 (Boss-Website)

> 🎨 **BossJob-Helper 产品落地页与在线下载中心** —— 基于 **React 18** + **Vite 6** + **TypeScript** + **TailwindCSS** + **Framer Motion** 构建的现代高颜值产品网站。

[![React](https://img.shields.io/badge/React-18.3-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.3-purple)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.11-ff0055)](https://www.framer.com/motion/)

---

## 目录

- [项目特点](#项目特点)
- [技术栈](#技术栈)
- [目录结构](#目录结构)
- [快速开始](#快速开始)
- [环境变量与下载配置](#环境变量与下载配置)
- [部署指南](#部署指南)

---

## 项目特点

1. **极致视觉美感**：采用了深色/高对比科技感调色盘、平滑渐变与丰富的光影发光效果。
2. **流畅动态微交互**：集成 Framer Motion 动画库，提供滚屏淡入、卡片悬浮提升与交互反馈。
3. **完全响应式适配**：完美兼容桌面端、Tablet 与移动端手机浏览。
4. **组件化高可维护**：高内聚 UI 模块划分（Hero, PainPoints, Features, Process, FAQ, FinalCTA）。

---

## 技术栈

- **核心框架**：[React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **构建工具**：[Vite 6](https://vitejs.dev/)
- **CSS 样式**：[Tailwind CSS](https://tailwindcss.com/) + [PostCSS](https://postcss.org/)
- **动画引擎**：[Framer Motion](https://www.framer.com/motion/)
- **图标库**：[Lucide React](https://lucide.dev/)
- **状态与路由**：[Zustand](https://github.com/pmndrs/zustand) + [React Router 7](https://reactrouter.com/)

---

## 目录结构

```
boss-website/
├── public/                 # 静态资源与 favicon
├── src/
│   ├── assets/             # 图片、插图与图标资源
│   ├── components/         # 核心落地页 UI 组件
│   │   ├── Navbar.tsx      # 顶部导航栏
│   │   ├── Hero.tsx        # 首屏 Hero 区域与主下载入口
│   │   ├── PainPoints.tsx  # 手动投递 vs AI 智能海投对比
│   │   ├── Features.tsx    # 4维筛选/SidePanel/AI招呼语特性展示
│   │   ├── Process.tsx     # 1分钟极速安装与使用流程
│   │   ├── FAQ.tsx         # 常见问题折叠面板
│   │   ├── FinalCTA.tsx    # 底部下载与行动召唤
│   │   └── Reveal.tsx      # Framer Motion 滚动加载动画包裹组件
│   ├── hooks/              # 自定义 React Hooks
│   ├── lib/                # 工具函数 (utils.ts)
│   ├── pages/              # 页面路由视图
│   ├── App.tsx             # 根组件
│   ├── main.tsx            # 应用入口
│   └── index.css           # 全局 Tailwind CSS 样式文件
├── index.html              # HTML 模板
├── tailwind.config.js      # Tailwind 主题与扩展配置
├── vite.config.ts          # Vite 构建配置
├── package.json            # 依赖与脚本配置
└── README.md               # 项目说明文档
```

---

## 快速开始

### 1. 环境要求

- **Node.js** >= 18.0.0
- **pnpm** (推荐) 或 `npm` / `yarn`

### 2. 安装依赖

```bash
pnpm install
# 或
npm install
```

### 3. 本地启动开发服务器

```bash
pnpm run dev
# 或
npm run dev
```

启动后可在浏览器访问 `http://localhost:5173` 进行实时预览与调试。

### 4. 代码检查与构建

```bash
# 类型检查
pnpm run check

# 构建生产产物
pnpm run build

# 预览生产构建产物
pnpm run preview
```

---

## 环境变量与下载配置

网站中的 Chrome 扩展下载链接可通过配置环境或直接在配置中指定（例如蓝奏云、GitHub Releases 或 CDN 镜像直链），确保用户点击“下载扩展程序”时可快速获取最新的插件 ZIP 包。

---

## 部署指南

构建产物位于 `dist/` 目录中，可直接部署至任意静态托管平台：

- **Cloudflare Pages** (推荐)
- **Vercel / Netlify**
- **Nginx / Apache 静态服务器**

```bash
# 生成产物
pnpm run build
```

产物包含优化的 JS/CSS 拆包与压缩文件，支持 HTTP/2 与 CDN 缓存控制。
