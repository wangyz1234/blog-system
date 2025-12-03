import React from 'react';
import { StaticRouter } from 'react-router-dom/server';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ArticleDetailPage from './pages/ArticleDetailPage';

/**
 * 服务端 App 组件
 * 使用 StaticRouter 进行服务端路由匹配
 */
const AppServer = ({ url, initialData = {} }) => {
  return (
    <StaticRouter location={url}>
      <Layout>
        {/* 根据URL渲染对应的组件 */}
        {url === '/' || url === '/articles' ? (
          <HomePage initialArticles={initialData.articles} />
        ) : url.startsWith('/article/') ? (
          <ArticleDetailPage initialArticle={initialData.article} />
        ) : (
          <HomePage initialArticles={initialData.articles} />
        )}
      </Layout>
    </StaticRouter>
  );
};

export default AppServer;