// Webpack 服务端构建入口
import React from 'react';
import { StaticRouter } from 'react-router-dom/server';
import Layout from '../client/src/components/Layout';
import HomePage from '../client/src/pages/HomePage';
import ArticleDetailPage from '../client/src/pages/ArticleDetailPage';

/**
 * 服务端 App 组件
 */
const AppServer = ({ url, initialData = {} }) => {
  return (
    <StaticRouter location={url}>
      <Layout>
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