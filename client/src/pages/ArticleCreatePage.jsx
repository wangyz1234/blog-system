import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ArticleForm from '../components/ArticleForm';
import { createArticle } from '../utils/api';

/**
 * 创建文章页面
 */
const ArticleCreatePage = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // 提交创建
  const handleSubmit = async (articleData) => {
    try {
      setSubmitting(true);
      setError(null);
      
      const newArticle = await createArticle(articleData);
      
      // 创建成功，跳转到文章详情页
      navigate(`/article/${newArticle.id}`);
    } catch (err) {
      setError(err.message || '创建文章失败');
      console.error('创建文章错误：', err);
    } finally {
      setSubmitting(false);
    }
  };

  // 取消创建
  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div>
      {error && (
        <div style={styles.errorBanner}>
          <p>{error}</p>
        </div>
      )}
      <ArticleForm
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isLoading={submitting}
      />
    </div>
  );
};

const styles = {
  errorBanner: {
    backgroundColor: '#fee',
    color: '#e74c3c',
    padding: '1rem',
    borderRadius: '4px',
    marginBottom: '1rem',
    border: '1px solid #e74c3c',
    maxWidth: '800px',
    margin: '0 auto 1rem'
  }
};

export default ArticleCreatePage;