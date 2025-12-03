import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import ArticleEditPage from './pages/ArticleEditPage';
import ArticleCreatePage from './pages/ArticleCreatePage';

/**
 * 根组件
 * 配置 React Router，定义路由规则
 */
const App = () => {
  // 从 window 对象获取服务端传递的初始数据
  const initialData = window.__INITIAL_DATA__ || {};

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* 首页路由 - 显示文章列表 */}
          <Route 
            path="/" 
            element={<HomePage initialArticles={initialData.articles} />} 
          />
          
          {/* 文章列表路由 */}
          <Route 
            path="/articles" 
            element={<HomePage initialArticles={initialData.articles} />} 
          />
          
          {/* 创建文章路由 */}
          <Route 
            path="/article/create" 
            element={<ArticleCreatePage />} 
          />
          
          {/* 文章详情路由 */}
          <Route 
            path="/article/:id" 
            element={<ArticleDetailPage initialArticle={initialData.article} />} 
          />
          
          {/* 编辑文章路由 */}
          <Route 
            path="/article/:id/edit" 
            element={<ArticleEditPage />} 
          />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;