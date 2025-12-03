import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { deleteArticle } from '../utils/api';

/**
 * 文章详情组件
 * 显示文章完整内容，包括标题、作者、时间、内容
 */
const ArticleDetail = ({ article, onDelete }) => {
  const navigate = useNavigate();

  // 格式化日期
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // 删除文章
  const handleDelete = async () => {
    if (!window.confirm(`确定要删除文章《${article.title}》吗？此操作不可恢复。`)) {
      return;
    }

    try {
      await deleteArticle(article.id);
      // 删除成功
      if (onDelete) {
        onDelete();
      } else {
        navigate('/');
      }
    } catch (error) {
      alert('删除失败：' + error.message);
    }
  };

  // 如果文章不存在
  if (!article) {
    return (
      <div style={styles.notFound}>
        <h2>文章不存在</h2>
        <Link to="/" style={styles.backLink}>
          返回首页
        </Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      {/* 返回按钮和操作按钮 */}
      <div style={styles.header}>
        <Link to="/" style={styles.backLink}>
          ← 返回文章列表
        </Link>
        <div style={styles.actionButtons}>
          <button
            onClick={() => navigate(`/article/${article.id}/edit`)}
            style={styles.editButton}
          >
            编辑
          </button>
          <button
            onClick={handleDelete}
            style={styles.deleteButton}
          >
            删除
          </button>
        </div>
      </div>

      {/* 文章内容 */}
      <article style={styles.article}>
        <h1 style={styles.title}>{article.title}</h1>
        
        <div style={styles.meta}>
          <span style={styles.author}>
            <strong>作者：</strong>{article.author || '匿名'}
          </span>
          <span style={styles.date}>
            <strong>发布时间：</strong>{formatDate(article.created_at)}
          </span>
          {article.updated_at !== article.created_at && (
            <span style={styles.updateDate}>
              <strong>更新时间：</strong>{formatDate(article.updated_at)}
            </span>
          )}
        </div>

        <div style={styles.content}>
          {/* 将内容按换行分割显示 */}
          {article.content && article.content.split('\n').map((paragraph, index) => (
            <p key={index} style={styles.paragraph}>
              {paragraph || '\u00A0'}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
};

// 样式对象（在原有样式基础上添加）
const styles = {
  container: {
    width: '100%',
    maxWidth: '800px',
    margin: '0 auto'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem'
  },
  backLink: {
    display: 'inline-block',
    color: '#3498db',
    textDecoration: 'none',
    fontSize: '1rem',
    transition: 'color 0.3s'
  },
  actionButtons: {
    display: 'flex',
    gap: '0.5rem'
  },
  editButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#3498db',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '0.9rem',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  },
  deleteButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#e74c3c',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '0.9rem',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  },
  article: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    border: '1px solid #e0e0e0'
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '1.5rem',
    color: '#2c3e50',
    lineHeight: '1.3'
  },
  meta: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    marginBottom: '2rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid #e0e0e0',
    fontSize: '0.95rem',
    color: '#7f8c8d'
  },
  author: {
    fontWeight: '500'
  },
  date: {
    color: '#95a5a6'
  },
  updateDate: {
    color: '#95a5a6',
    fontSize: '0.9rem'
  },
  content: {
    lineHeight: '1.8',
    color: '#333',
    fontSize: '1.1rem'
  },
  paragraph: {
    marginBottom: '1.5rem',
    textAlign: 'justify'
  },
  notFound: {
    textAlign: 'center',
    padding: '3rem',
    color: '#7f8c8d'
  }
};

export default ArticleDetail;