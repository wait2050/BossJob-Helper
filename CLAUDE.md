# AI-BossJob 海投助手

## 项目概述

BOSS 直聘自动化海投 Chrome 浏览器插件（Manifest V3），核心源码位于 `boss-helper1.1.1/boss-extension`。

匹配域名：`*://*.zhipin.com/*`

## 插件与后端架构

| 模块/系统 | 说明 |
|------|------|
| **Chrome Extension (MV3)** | 核心插件，负责自动化沟通、聊天监听、AI 回复与 UI 交互 |
| **boss-worker** | Cloudflare Worker 云端后端，提供遥测、卡密鉴权与 Remote Config 动态配置推送 |
| **boss-website** | 产品官网与落地页 |

## 技术注意

- 规范的 Chrome Extension (Manifest V3) 架构 (`background.js` Service Worker + `content_scripts` + `sidePanel`)
- 插件配置支持存储在 `chrome.storage.local`
- 云端选词器 (Selectors) / Prompt 模版可通过 `boss-worker` 进行免下载热更新 (Remote Config Push)
- 支持应用内新版本检测与升级提示弹窗

## 项目记忆

`.claude/memory/` 目录维护了本项目的持久记忆。每次会话必须：
1. 会话开始时读取 `memory/MEMORY.md` 了解项目背景
2. 会话结束前检查是否有新的项目信息需要记录，如有则更新 `memory/` 目录下的对应文件
3. 重要的决策、问题定位、用户偏好都应写入记忆
