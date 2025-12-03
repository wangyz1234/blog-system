import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ArticleForm from '../components/ArticleForm';
import { fetchArticleById, updateArticle } from '../utils/api';

/**
 * 文章编辑页面
 */
const ArticleEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // 加载文章数据
  useEffect(() => {
    const loadArticle = async () => {
      const articleId = parseInt(id);
      if (isNaN(articleId) || articleId <= 0) {
        setError('无效的文章ID');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        const data = await fetchArticleById(articleId);
        setArticle(data);
      } catch (err) {
        setError(err.message || '加载文章失败');
        console.error('加载文章错误：', err);
      } finally {
        setLoading(false);
      }
    };

    loadArticle();
  }, [id]);

  // 提交更新
  const handleSubmit = async (articleData) => {
    try {
      setSubmitting(true);
      setError(null);
      
      await updateArticle(parseInt(id), articleData);
      
      // 更新成功，跳转到文章详情页
      navigate(`/article/${id}`);
    } catch (err) {
      setError(err.message || '更新文章失败');
      console.error('更新文章错误：', err);
    } finally {
      setSubmitting(false);
    }
  };

  // 取消编辑
  const handleCancel = () => {
    navigate(`/article/${id}`);
  };

  if (loading) {
    return (
      <div style={styles.loading}>
        <div style={styles.spinner}>⏳</div>
        <p>加载中...</p>
      </div>
    );
  }

  if (error && !article) {
    return (
      <div style={styles.error}>
        <h2>❌ 加载失败</h2>
        <p>{error}</p>
        <button 
          onClick={() => navigate('/')} 
          style={styles.button}
        >
          返回首页
        </button>
      </div>
    );
  }

  return (
    <div>
      {error && (
        <div style={styles.errorBanner}>
          <p>{error}</p>
        </div>
      )}
      <ArticleForm
        article={article}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={submitting}
      />
    </div>
  );
};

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
  errorBanner: {
    backgroundColor: '#fee',
    color: '#e74c3c',
    padding: '1rem',
    borderRadius: '4px',
    marginBottom: '1rem',
    border: '1px solid #e74c3c'
  },
  button: {
    padding: '0.75rem 2rem',
    backgroundColor: '#3498db',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer',
    marginTop: '1rem'
  }
};

export default ArticleEditPage;