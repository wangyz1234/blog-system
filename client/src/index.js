// 客户端入口文件
import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import App from './App';

// 当页面加载完成后，进行 hydration（水合）
const container = document.getElementById('root');

if (container) {
  // 使用 hydrateRoot 进行 hydration（因为服务端已经渲染了内容）
  hydrateRoot(container, <App />);
  console.log('✅ React 应用已成功 hydration');
} else {
  console.error('找不到 root 元素！');
}