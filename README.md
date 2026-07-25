# BossJob-Helper (BOSS 海投助手 v1.1.1)

BOSS 直聘 AI 海投助手 — Chrome 浏览器扩展 (Manifest V3) + Cloudflare Worker 云端后端 + Vite 落地营销官网。

[![GitHub](https://img.shields.io/badge/GitHub-h1077%2FBossJob--Helper-blue)](https://github.com/h1077/BossJob-Helper)
[![Version](https://img.shields.io/badge/Version-1.1.1-green)]()
[![Platform](https://img.shields.io/badge/Chrome%20Extension-Manifest%20V3-orange)]()

> [!IMPORTANT]
> **📌 稳定版本锚点（当前完美工作版）**
> - **版本状态**：`v1.1.1 稳定版` (功能测试完全通过)
> - **Git 分支**：`back-to-july6`
> - **Commit Hash**：`b8625004eb10aaae6f511042bbf70fc0de395f1d`（短 Commit ID: `b862500`）
>
> **若后续改动导致异常，快速回退到当前完美版本的 Git 指南：**
> ```bash
> # 放弃当前本地未提交更改，并强制回退到该稳定版本
> git reset --hard b862500
>
> # 或者拉出独立的稳定分支
> git checkout -b v1.1.1-stable b862500
> ```

---

## 💡 整体架构与项目组件

```
┌─────────────────────────┐           ┌──────────────────────────────┐           ┌─────────────────────────┐
│ Chrome 插件 (用户侧)    │   HTTPS   │ Cloudflare Worker (后端服务) │   HTTPS   │ DeepSeek API (AI 大模型)│
│ boss-extension/         │ ────────> │ https://boss.luckyioo.cc.cd │ ────────> │ (AI 针对性招呼语生成)  │
│ - 4 维维度筛选          │           │ boss-worker/                 │           └─────────────────────────┘
│ - 智能调度 (3独立开关)  │           │ - 设备/用户鉴权 (短信登录)    │
│ - 已投递历史 & 自动去重 │           │ - 卡密兑换与额度管理 (KV)    │           ┌─────────────────────────┐
│ - 审核确认列表 & 状态徽章│           │ - 投递成功扣费 & AI 请求代理 │ ────────> │ Cloudflare KV 存储      │
└─────────────────────────┘           └──────────────────────────────┘           │ (用户余额 / 卡密状态)   │
             ▲                                       ▲                           └─────────────────────────┘
             │                                       │
┌────────────┴────────────┐                 ┌────────┴────────┐
│ Vite 落地营销官网       │                 │ 第三方自动发卡  │
│ boss-website/           │                 │ 售卖充值卡密    │
└─────────────────────────┘                 └─────────────────┘
```

| 组件目录 | 类型 | 说明 |
|---|---|---|
| `boss-helper1.1.1/boss-extension/` | **Chrome 插件** | 核心扩展程序。包含侧边栏控制台 (Sidepanel)、后台调度 Service Worker、页面 DOM 匹配及聊天发送脚本。 |
| `boss-worker/` | **Cloudflare Worker** | 云端 API 服务。包含鉴权、卡密兑换、投递扣费、 DeepSeek AI 代理及**卡密批量生成工具**。 |
| `boss-website/` | **营销落地官网** | 基于 React + Vite 开发的产品落地页，包含卖点展示、卡密购买引导与插件下载导流。 |

---

## 🔥 核心功能特性

### 1. 🎯 智能筛选与高管优先排序
* **4 维精确筛选**：支持按求职类型、工作经验、学历要求、公司规模等维度在 BOSS URL 参数级过滤。
* **老板/法人直招识别**：自动识别 HR 职位（如创始人、CEO、总经理、法人），标记 `👔直招`。
* **HR 职级排序去重**：同一公司若有多个岗位，自动只保留 HR 职级最高的岗位优先沟通。

### 2. 🤖 千岗千面 AI 针对性招呼语
* 结合求职者简历与岗位 JD，调用 DeepSeek 大模型自动生成个性化针对性打招呼短语（带 24 小时本地缓存，避免重复消耗 Token）。

### 3. ⏱ 智能调度系统（3 个独立控制开关）
* **仅工作日投递**：周末自动挂起，周一恢复。
* **避开午休时段**：每天 12:00 ~ 14:00 自动暂停，14:00 后自动恢复。
* **自适应间隔**：每投递 3 个岗位自动暂停 30 秒，模拟真实人工操作节奏。

### 4. 📜 已投递历史管理与再次投递双重去重
* **实时历史面板**：侧边栏内置“已投递历史”卡片，展示已投岗位的名称、公司、HR、薪资及投递时间。
* **搜索与清理**：支持按关键词搜索历史记录；支持单条记录删除（删除后可对该岗位重新投递）及一键清空历史。
* **双重去重**：再次运行海投时，自动对比`岗位 ID`、`规范化公司名_岗位名` 以及 `已投公司集合`，精准拦截已投岗位。

### 5. 📋 审核确认列表保留与实时状态流转
* **列表持续保留**：收集/筛选岗位完成后生成列表，点击【投递选中】后列表保持展开，不消失。
* **状态徽章实时流转**：
  - `待投递` (灰色) ➔ `⏳ 投递中...` (蓝色高亮) ➔ `✓ 成功` (绿色) / `✕ 失败` (红色，悬浮查看原因)
* **批次重试**：投递完成后解锁控制，方便对未选中或失败的岗位直接进行重试。

### 6. 🔄 应用内新版本检测与选择器/Prompt 云端免下载热更新 (Remote Config Push)
* **应用内新版本检测**：侧边栏自动同步云端版本号。若有普通更新，显示顶部 UI Alert Banner 与更新日志；若低于最低兼容版本，开启强更遮罩锁定投递按钮，引导用户前往下载最新 zip 包。
* **DOM 选择器与 Prompt 热更新**：使用 JS Proxy 动态代理 `SELECTORS`，启动时从 Worker / KV 异步同步最新的 CSS 选择器规则与 AI Prompt 模版。当 BOSS 直聘 DOM 变动或 Prompt 优化时，无需重新下载插件 zip 即可秒级完成无感修复。

---

## 🔑 商业化与卡密生成

### 卡密系统全流程
1. **生成卡密**：在 `boss-worker/` 目录下运行 Node 脚本批量生成卡密并输出 wrangler 上传 JSON：
   ```bash
   cd boss-worker
   node scripts/generate-cards-bulk.js [生成数量] [每张卡密额度]
   # 示例：生成 100 张卡密，每张含 100 次投递额度
   node scripts/generate-cards-bulk.js 100 100
   ```
2. **导入 Cloudflare KV**：
   ```bash
   npx wrangler kv key put --namespace-id=a24b19824de24961b48270384f6bb613 --bulk scripts/cards-bulk.json
   ```
3. **用户兑换**：用户在发卡平台购买卡密（如 `BOSS-A1B2C3D4`），在插件侧边栏“额度与充值”板块输入即可秒级充值到账。

---

## 🛠 插件开发与混淆构建

如修改了 `boss-extension/src/` 中的源码，在发布前运行打包混淆脚本：

```bash
cd boss-helper1.1.1/boss-extension
node build.js
```

混淆构建产物将输出在 `boss-extension/dist/` 目录，在 Chrome `chrome://extensions` 中加载该目录即可。

---

## 📌 最近更新与完成记录 (Recent Updates)

> **最近完成（v1.1.0）**：【应用内版本更新检测与云端动态配置推送】已上线
> 1. **应用内新版本检测与弹窗提示 (In-App Update Checker)**：插件打开时调用 `/api/config` 检测版本，显示优雅的顶部 Alert Banner 与强更 Modal 遮罩。
> 2. **选择器与 Prompt 云端免下载热更新 (Remote Config Push)**：DOM 选择器和 AI 提示词与 Cloudflare Worker / KV 实时同步，无感修包免重新下载。

---

## 免责声明

1. 本项目仅供技术学习与交流使用。
2. 使用本插件产生的所有行为及后果（包括但不限于平台限制、账号风控）由使用者自行承担。
3. 请遵守 BOSS 直聘平台规则，合理设置控制参数与投递频率。
