# 🐱 NekoShell — 编程猫娘主题

> 把 DeepSeek Harness Shell 打扮成粉紫配色的编程猫娘，右下角一只会说话的猫娘陪你写代码。

## ✨ 功能

- 🎨 **粉紫猫娘主题** — 樱花粉 × 薰衣草紫，亮色/暗色各一套配色
- 🌸 **柔光氛围** — 页面角落粉色光晕、圆润滚动条、粉色选中色
- 🐾 **猫娘浮层** — 右下角可展开/收起，头像（SenseNova U1 Fast 生成）、语录轮播、撸猫气泡
- 💬 **撸猫互动** — 点头像会摇摆 + 弹气泡撒娇
- 🐋 **Hero 品牌替换** — 鲸鱼 logo 隐藏、slogan 换成猫娘文案、"预览版"徽章换成 NekoShell
- 📐 **辅助元素** — 侧栏底部 🐾 开关、输入框左侧迷你 🐾、会话标题"猫娘陪写代码"徽章

## 🛡 安全性

v1.0 是**稳定版**，已移除所有高危操作：
- ❌ 无 4 秒轮询（`host.call`）
- ❌ 无拖拽（`pointer capture`）
- ❌ 无 Host RPC（`harness.handle`）
- ❌ 无状态轮询
- ✅ 仅保留：主题覆盖、CSS 注入、静态浮层、撸猫动画

## 📦 安装方式

### 通过 DSH 动态插件（推荐）

在 DSH 会话中让 agent 执行以下 `cordis_define`：

```json
cordis_define
  plugin: { kind: "new", idPrefix: "neko" }
  name: "NekoShell — 编程猫娘主题"
  purpose: "粉紫猫娘主题：全局主题色、柔光背景、猫娘浮层、撸猫动画、Hero 品牌替换。"
  code: {
    host: <host.js 内容>,
    client: <client.js 内容>
  }
```

### 前置条件

1. **头像图片**：将 `avatar.png` 放到 `D:\dsh\.neko\neko-avatar-512.png`（或修改 `host.js` 中的 `IMG_PATH` 路径）
2. 图片由 **SenseNova U1 Fast** 生成，你也可以用其他模型生成自己的猫娘形象替换

### 手动安装

1. 将 `host.js` 和 `client.js` 的内容复制到 `cordis_define` 的 `code.host` 和 `code.client` 字段
2. 执行 `cordis_define` 后，你的 agent 会返回 Plugin ID 和 Package ID
3. 执行 `cordis_run` 激活插件
4. 在 GUI 中批准运行

## 🗂 文件结构

```
neko-shell/
├── plugin.json       # 插件元数据
├── client.js         # 客户端代码（浏览器端）
├── host.js           # 主机端代码（静态路由服务）
├── avatar.png        # 猫娘头像（512px 缩略图）
├── README.md         # 本文件
└── docs/             # 截图/文档
    ├── hero.png
    └── panel.png
```

## ⚙️ 自定义

- **换头像**：替换 `avatar.png`，或修改 `host.js` 中的 `IMG_PATH` 指向你的图片
- **换配色**：修改 `client.js` 中 `theme.overrideTokens` 的 light/dark 色值
- **换语录**：修改 `client.js` 中 `lines` 和 `petLines` 数组
- **换 slogan**：修改 `client.js` 中 CSS `::after` 的 `content`

## 📄 许可

MIT