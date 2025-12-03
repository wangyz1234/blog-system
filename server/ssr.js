// 服务端渲染入口文件
const React = require('react');
const { renderToString } = require('react-dom/server');

/**
 * SSR 渲染函数
 * @param {string} url - 请求的URL路径
 * @param {Object} initialData - 初始数据（从数据库获取）
 * @returns {string} 渲染后的HTML字符串
 */
const renderApp = async (url, initialData = {}) => {
  try {
    // 动态导入编译后的服务端组件
    // 注意：需要先运行 npm run build:server 生成 dist/server-bundle.js
    let AppServer;
    
    try {
      // 清除require缓存，确保获取最新代码
      const bundlePath = require.resolve('./dist/server-bundle');
      delete require.cache[bundlePath];
      AppServer = require('./dist/server-bundle').default || require('./dist/server-bundle');
    } catch (error) {
      console.error('加载服务端bundle失败：', error.message);
      // 如果bundle不存在，返回简单的HTML
      return '<div><h1>SSR 博客系统</h1><p>正在加载...</p></div>';
    }

    // 使用 StaticRouter 进行服务端路由匹配
    const html = renderToString(
      React.createElement(AppServer, { url, initialData })
    );
    
    return html;
  } catch (error) {
    console.error('渲染React组件失败：', error);
    // 返回错误信息
    return `<div><h1>渲染错误</h1><p>${error.message}</p></div>`;
  }
};

module.exports = renderApp;