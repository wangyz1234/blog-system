import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ArticleDetail from '../components/ArticleDetail';
import { fetchArticleById } from '../utils/api';

/**
 * 文章详情页组件
 * 显示单篇文章详情，从API获取数据
 * 如果提供了初始数据，优先使用（SSR场景）
 */
const ArticleDetailPage = ({ initialArticle }) => {
  // 从URL参数中获取文章ID
  const { id } = useParams();
  const navigate = useNavigate();
  
  // 状态管理
  const [article, setArticle] = useState(initialArticle || null);
  const [loading, setLoading] = useState(!initialArticle); // 如果有初始数据，不显示加载
  const [error, setError] = useState(null);

  // 组件挂载时获取数据（如果没有初始数据）
  useEffect(() => {
    // 如果已经有初始数据（来自SSR），就不需要再获取
    if (initialArticle) {
      return;
    }

    // 验证ID是否有效
    const articleId = parseInt(id);
    if (isNaN(articleId) || articleId <= 0) {
      setError('无效的文章ID');
      setLoading(false);
      return;
    }

    const loadArticle = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchArticleById(articleId);
        setArticle(data);
      } catch (err) {
        setError(err.message || '加载文章失败');
        console.error('加载文章详情错误：', err);
      } finally {
        setLoading(false);
      }
    };

    loadArticle();
  }, [id, initialArticle]);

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
        <div style={styles.buttonGroup}>
          <button 
            onClick={() => navigate('/')} 
            style={styles.button}
          >
            返回首页
          </button>
          <button 
            onClick={() => window.location.reload()} 
            style={styles.button}
          >
            重试
          </button>
        </div>
      </div>
    );
  }

  // 正常显示
  return (
    <div>
      <ArticleDetail article={article} />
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
  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'center',
    marginTop: '1.5rem'
  },
  button: {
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

export default ArticleDetailPage;