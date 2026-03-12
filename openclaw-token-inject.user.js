// ==UserScript==
// @name         OpenClaw Control Token 注入
// @namespace    https://github.com/GBoos/openclaw-userscripts
// @version      1.0.0
// @description  网站加载时自动写入 OpenClaw 控制令牌到 sessionStorage
// @author       GBoos
// @match        http://127.0.0.1:18789/*
// @match        http://192.168.1.4:18789/*
// @match        https://127.0.0.1:18789/*
// @match        https://192.168.1.4:18789/*
// @grant        GM_addElement
// @grant        GM_registerMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @run-at       document-start
// ==/UserScript==

// ==================== 配置区域 ====================
// Token 配置：默认值为 "1"，可通过油猴菜单修改
const CONFIG = {
    TOKEN: GM_getValue('openclaw_token', '1'),  // 默认值：1，后续可在菜单中修改
    AUTO_BUILD_WS_URL: true,
    DEBUG: true
};
// ================================================

// 构建 WebSocket URL
const wsUrl = CONFIG.AUTO_BUILD_WS_URL
    ? window.location.protocol.replace('http', 'ws') + '//' + window.location.host
    : CONFIG.MANUAL_WS_URL;

// 生成 Storage Key
const TOKEN_KEY = `openclaw.control.token.v1:${wsUrl}`;

// 注入 Token 到页面
GM_addElement('script', {
    textContent: `
        sessionStorage.setItem('${TOKEN_KEY}', '${CONFIG.TOKEN}');
        ${CONFIG.DEBUG ? `console.log('[OpenClaw] Token injected:', '${TOKEN_KEY}', '=', '${CONFIG.TOKEN}');` : ''}
    `
});

// 注册菜单命令：配置 Token
GM_registerMenuCommand('⚙️ 配置 OpenClaw Token', function() {
    const newToken = prompt('请输入 OpenClaw 控制令牌 (默认为 1):', CONFIG.TOKEN);
    if (newToken !== null && newToken.trim() !== '') {
        GM_setValue('openclaw_token', newToken.trim());
        alert('✅ Token 已保存！刷新页面生效。');
        console.log('[OpenClaw] Token updated:', newToken.trim());
    }
});

if (CONFIG.DEBUG) {
    console.log('[OpenClaw] Configuration:', { wsUrl, tokenKey: TOKEN_KEY, token: CONFIG.TOKEN });
}
