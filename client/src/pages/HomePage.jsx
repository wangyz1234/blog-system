import React, { useState, useEffect, useRef } from 'react';
import ArticleList from '../components/ArticleList';
import { fetchArticles } from '../utils/api';
import { useLocation } from 'react-router-dom';

/**
 * 首页组件
 * 显示文章列表，从API获取数据
 */
const HomePage = ({ initialArticles }) => {
  const location = useLocation();
  const scrollContainerRef = useRef(null);
  // 状态管理
  const [articles, setArticles] = useState(initialArticles || []);
  const [loading, setLoading] = useState(!initialArticles);
  const [error, setError] = useState(null);
  // 位置存储key
  const SCROLL_POSITION_KEY = 'articleListScrollPosition';

  // 保存滚动位置
  const saveScrollPosition = () => {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    console.log('%c SavePosition!!!', 'font-size:13px; background:pink; color:#bf2c9f;', scrollY);
    sessionStorage.setItem(SCROLL_POSITION_KEY, scrollY.toString());
  };

  // 恢复滚动位置
  const restoreScrollPosition = () => {
    console.log('%c RestorePosition!!!', 'font-size:13px; background:pink; color:#bf2c9f;')
    const savedPosition = sessionStorage.getItem(SCROLL_POSITION_KEY);
    if (savedPosition) {
      // 使用 setTimeout 确保 DOM 已渲染
      setTimeout(() => {
        window.scrollTo(0, parseInt(savedPosition, 10));
      }, 0);
    }
  };
  // 加载文章列表，会调用接口获取数据
  const loadArticles = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchArticles();
      setArticles(data);
      restoreScrollPosition();
    } catch (err) {
      setError(err.message || '加载文章列表失败');
      console.error('加载文章列表错误：', err);
    } finally {
      setLoading(false);
    }
  };

  // 组件挂载时获取数据（如果没有初始数据）
  useEffect(() => {
    if (initialArticles && initialArticles.length > 0) {
      restoreScrollPosition();
      return;
    }
    loadArticles();
  }, [initialArticles]);

  // 监听路由变化，保存滚动位置
  useEffect(() => {
    // 当离开页面时保存滚动位置
    const handleBeforeUnload = () => {
      saveScrollPosition();
    };

    // 监听滚动事件，实时保存位置（可选，更精确）
    const handleScroll = () => {
      saveScrollPosition();
    };

    // 如果是文章列表页，监听滚动
    if (location.pathname === '/' || location.pathname === '/articles') {
      window.addEventListener('scroll', handleScroll);
      window.addEventListener('beforeunload', handleBeforeUnload);
    }

    // 清理函数
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [location.pathname]);

  // 删除文章后的回调
  const handleDelete = () => {
    loadArticles();
  };

  // 加载状态
  if (loading) {
    return (
      <div style={styles.loading}>
        <div style={styles.spinner}>⏳</div>
        <p>加载中...</p>
      </div>
    );
  }

  // 错误状态
  if (error) {
    return (
      <div style={styles.error}>
        <h2>❌ 加载失败</h2>
        <p>{error}</p>
        <button 
          onClick={loadArticles} 
          style={styles.retryButton}
        >
          重试
        </button>
      </div>
    );
  }

  // 正常显示
  return (
    <div>
      <ArticleList articles={articles} onDelete={handleDelete} />
    </div>
  );
};

// 样式对象
const styles = {
  loading: {
    textAlign: 'center',
    padding: '4rem 2rem',
    color: '#7f8c8d'
  },
  spinner: {
    fontSize: '3rem',
    marginBottom: '1rem'
  },
  error: {
    textAlign: 'center',
    padding: '4rem 2rem',
    color: '#e74c3c'
  },
  retryButton: {
    marginTop: '1rem',
    padding: '0.75rem 2rem',
    backgroundColor: '#3498db',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  }
};

export default HomePage;