require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态文件服务
app.use(express.static(path.join(__dirname, '../client/public')));

// API 路由
const articleRouter = require('./routes/articles');
app.use('/api/articles', articleRouter);

// API 信息路由
app.get('/api', (req, res) => {
  res.json({
    message: 'API 接口正常',
    endpoints: {
      articles: {
        list: 'GET /api/articles',
        detail: 'GET /api/articles/:id'
      }
    }
  });
});

// ========== SSR 路由处理 ==========
// 读取HTML模板
const htmlTemplate = fs.readFileSync(
  path.join(__dirname, '../client/public/index.html'),
  'utf-8'
);

// SSR 渲染函数
const renderSSR = require('./ssr');

// 数据预获取函数
const getInitialData = async (url) => {
  const initialData = {};
  
  try {
    // 如果是文章列表页
    if (url === '/' || url === '/articles') {
      const articleController = require('./controllers/articleController');
      // 这里需要同步获取数据，我们创建一个同步版本
      const db = require('./config/database');
      const util = require('util');
      const query = util.promisify(db.query).bind(db);
      
      try {
        const results = await query('SELECT * FROM articles ORDER BY created_at DESC');
        initialData.articles = results;
      } catch (error) {
        console.error('获取文章列表失败：', error);
        initialData.articles = [];
      }
    }
    // 如果是文章详情页
    else if (url.startsWith('/article/')) {
      const articleId = parseInt(url.split('/')[2]);
      if (!isNaN(articleId)) {
        const db = require('./config/database');
        const util = require('util');
        const query = util.promisify(db.query).bind(db);
        
        try {
          const results = await query('SELECT * FROM articles WHERE id = ?', [articleId]);
          if (results.length > 0) {
            initialData.article = results[0];
          }
        } catch (error) {
          console.error('获取文章详情失败：', error);
        }
      }
    }
  } catch (error) {
    console.error('数据预获取错误：', error);
  }
  
  return initialData;
};

// SSR 路由处理
app.get('*', async (req, res) => {
  // 如果是API请求，跳过
  if (req.path.startsWith('/api')) {
    return;
  }
  
  try {
    // 1. 预获取数据
    const initialData = await getInitialData(req.originalUrl);
    
    // 2. 渲染React组件为HTML
    const reactHTML = await renderSSR(req.originalUrl, initialData);
    
    // 3. 将初始数据注入到HTML中（供客户端使用）
    const dataScript = `<script>window.__INITIAL_DATA__ = ${JSON.stringify(initialData)};</script>`;
    
    // 4. 将渲染好的HTML注入到模板中
    const finalHTML = htmlTemplate
      .replace(
        '<div id="root"></div>',
        `<div id="root">${reactHTML}</div>`
      )
      .replace(
        '</body>',
        `${dataScript}</body>`
      );
    
    // 5. 返回完整的HTML
    res.send(finalHTML);
  } catch (error) {
    console.error('SSR渲染错误：', error);
    // 出错时返回基础HTML，让客户端渲染
    const fallbackHTML = htmlTemplate.replace(
      '<div id="root"></div>',
      '<div id="root"><h1>加载中...</h1></div>'
    );
    res.send(fallbackHTML);
  }
});

// 404处理
app.use((req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({
      error: '404 - API接口未找到',
      message: `请求的路径 ${req.originalUrl} 不存在`
    });
  }
  // 其他请求也进行SSR渲染
  renderSSR(req.originalUrl, {}).then(html => {
    const finalHTML = htmlTemplate.replace(
      '<div id="root"></div>',
      `<div id="root">${html}</div>`
    );
    res.send(finalHTML);
  });
});

// 全局错误处理
app.use((err, req, res, next) => {
  console.error('服务器错误：', err);
  res.status(500).json({
    error: '500 - 服务器内部错误',
    message: process.env.NODE_ENV === 'development' 
      ? err.message 
      : '服务器出现错误，请稍后重试'
  });
});

app.listen(PORT, () => {
  console.log('=================================');
  console.log('🚀 服务器启动成功！');
  console.log(`📍 运行地址: http://localhost:${PORT}`);
  console.log('=================================');
});

module.exports = app;