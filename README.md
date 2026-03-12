# OpenClaw Control Token 注入

自动为 OpenClaw Gateway Dashboard 注入控制令牌到 sessionStorage 的油猴脚本。

## 功能特性

- ✅ 自动注入 Token 到 sessionStorage
- ✅ 支持油猴菜单配置（无需修改代码）
- ✅ 自动适配多个地址（127.0.0.1 / 192.168.1.4）
- ✅ 持久化存储配置
- ✅ 调试日志输出

## 安装

### 前置要求

- 浏览器：Chrome / Edge / Firefox
- 扩展：[Tampermonkey](https://www.tampermonkey.net/)

### 安装步骤

1. **安装 Tampermonkey 扩展**
   - Chrome/Edge: [Chrome 商店链接](https://chrome.google.com/webstore/detail/tampermonkey/)
   - Firefox: [Firefox 商店链接](https://addons.mozilla.org/firefox/addon/tampermonkey/)

2. **安装脚本**
   - 方式 1: 点击 [直接安装](https://raw.githubusercontent.com/GBoos/openclaw-userscripts/main/openclaw-token-inject.user.js)
   - 方式 2: 手动复制 `openclaw-token-inject.user.js` 内容到 Tampermonkey

3. **访问 OpenClaw Dashboard**
   - `http://127.0.0.1:18789`
   - `http://192.168.1.4:18789`

## 配置

### 修改 Token

1. 访问 OpenClaw Dashboard
2. 点击浏览器右上角 Tampermonkey 图标
3. 点击 **"⚙️ 配置 OpenClaw Token"**
4. 输入新的 Token 值（**默认为 1，后续可自行修改**）
5. 点击确定 → 刷新页面生效

### 配置说明

| 配置项 | 说明 | 默认值 |
|--------|------|--------|
| Token | OpenClaw 控制令牌 | `1` |
| 自动构建 WS URL | 根据当前网址自动构建 WebSocket URL | `true` |
| 调试日志 | 是否输出调试信息 | `true` |

## 验证

在浏览器控制台（F12）输入：

```javascript
// 检查 Token 是否注入成功
sessionStorage.getItem('openclaw.control.token.v1:ws://127.0.0.1:18789')
// 输出："1" (或你设置的 Token 值)

// 查看所有 sessionStorage 内容
Object.entries(sessionStorage).forEach(([k, v]) => console.log(k, '=', v));
```

## 技术原理

- 使用 `GM_addElement` API 绕过 CSP（内容安全策略）
- 使用 `GM_getValue/SetValue` 持久化存储配置
- Token 存储在 `sessionStorage` 中，Key 格式：`openclaw.control.token.v1:<ws-url>`

## 目录结构

```
/project/node/openclaw-token-inject/
├── openclaw-token-inject.user.js   # 油猴脚本
├── README.md                        # 说明文档
└── LICENSE                          # 许可证（可选）
```

## 更新日志

### v1.0.0 (2026-03-12)
- 初始版本
- 支持 Token 注入
- 支持油猴菜单配置
- 支持多地址自动适配

## 许可证

MIT License

## 作者

GBoos (@OpenGBoss)

## 支持

如有问题，请提交 Issue 或联系作者。
