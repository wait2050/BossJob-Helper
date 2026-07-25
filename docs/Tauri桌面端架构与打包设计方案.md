# BOSS 海投助手 — Tauri 桌面端架构与多平台打包方案

## 1. ❓ 疑问解答与打包概念辨析

### Q1: `.app` 和 `.dmg` 我能开发吗？哪个更好？
- **你在 Mac 上开发天然支持 `.dmg` 与 `.app`！**
  - **`.app` (macOS Application)**：Mac 原生应用包。在开发调试阶段（`tauri dev`），本地生成的就是 `.app`，可直接双击运行和测试。
  - **`.dmg` (Disk Image 磁盘镜像)**：macOS 的标准安装分发格式。用户下载 `.dmg` 后打开，会将 `.app` 拖入 `/Applications` 应用程序目录。
  - **结论**：两者不是替代关系，而是**组合关系**！在 Mac 上，Tauri 一键打包会自动同时生成 `.app`（运行包）和 `.dmg`（安装镜像）。

### Q2: `.exe` (Windows) 如何在 Mac 上打包？
- **最佳实践：通过 GitHub Actions 云端 CI/CD 自动打包。**
- 在本地 Mac 上无需配置复杂的 Windows 交叉编译环境。只需将代码推送到 GitHub，GitHub Actions 会自动在 Linux、macOS 和 Windows 三个云端虚拟机上并行编译，最终产出：
  - macOS 苹果芯片 & Intel 芯片：`.dmg` / `.app`
  - Windows 系统：`.exe` (NSIS 一键安装包) / `.msi`

---

## 2. 🏛️ Tauri 桌面端技术架构设计

```
┌────────────────────────────────────────────────────────────────────────┐
│                        Tauri 2.0 桌面应用程序 (Rust)                   │
│                                                                        │
│  ┌──────────────────────────────┐    ┌──────────────────────────────┐  │
│  │ 窗口 1: 侧边栏/控制台 UI      │    │ 窗口 2: BOSS 直聘目标内嵌 UI │  │
│  │ (React / Vite)               │    │ (Embedded Webview)           │  │
│  │ - 卡密鉴权与余额显示          │    │ - https://www.zhipin.com     │  │
│  │ - 4 维筛选参数设置           │    │ - 自动注入 DOM 匹配脚本      │  │
│  │ - 投递历史与实时控制         │    │ - 自动执行打招呼与点击       │  │
│  └──────────────┬───────────────┘    └──────────────┬───────────────┘  │
│                 │                                   │                  │
│                 └─────────────┬─────────────────────┘                  │
│                               ▼                                        │
│                     Rust IPC 通信 & 本地存储                           │
└────────────────────────────────────────────────────────────────────────┘
```

### 核心亮点：
1. **绝佳用户体验**：无需下载浏览器插件、无需开启开发者模式，双击 `.exe` 或 `.dmg` 直接使用。
2. **极高安全性**：核心通信与卡密校验直接在 Rust 层执行，前端代码被编译固化，防破解能力远超纯 JS 插件。
3. **轻量高效**：内存占用仅约 50MB ~ 100MB（比 Electron 节省 70% 资源）。

---

## 3. 🗺️ 分阶段实施计划

### 阶段一：基础工程搭建与 Mac 本地运行 (Phase 1)
- [ ] 创建 `boss-tauri` 目录并初始化 Tauri v2 + React + TypeScript + TailwindCSS 模板。
- [ ] 配置 `tauri.conf.json`（设置应用名称、图标、权限模型）。
- [ ] 验证 macOS 本地构建（`npm run tauri dev` 启动 `.app` 调试界面）。

### 阶段二：嵌入网页与插件核心逻辑移植 (Phase 2)
- [ ] 在 Tauri 中创建主控制窗口与 BOSS 直聘目标 Webview 窗口。
- [ ] 将现有 `boss-extension` 的选择器逻辑 (`selectors.js`)、海投逻辑 (`content-search.js`) 移植为嵌入式脚本 (Init Scripts)。
- [ ] 打通控制台与 BOSS 网页之间的 Rust IPC / Window 事件通信。

### 阶段三：多平台 CI/CD 自动打包 (.dmg + .exe) (Phase 3)
- [ ] 配置 GitHub Actions 自动化构建脚本 (`.github/workflows/build-tauri.yml`)。
- [ ] 实现推送 Git Tag 时，GitHub 自动编译产出 `.dmg` (Mac) 和 `.exe` (Windows) 并生成 Release 下载链接。

---

## 4. 🚀 开发与打包指令速查

```bash
# 1. 本地开发调试（在 Mac 上启动 .app 原生窗口）
cd boss-tauri
npm run tauri dev

# 2. 本地 Mac 打包（产出 .dmg 和 .app）
npm run tauri build

# 3. 产物存放路径：
# boss-tauri/src-tauri/target/release/bundle/dmg/BossJob-Helper_1.2.0_x64.dmg
# boss-tauri/src-tauri/target/release/bundle/macos/BossJob-Helper.app
```
