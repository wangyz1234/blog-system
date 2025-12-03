import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { deleteArticle } from '../utils/api';

const ArticleList = ({ articles = [], onDelete }) => {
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
  const handleDelete = async (articleId, articleTitle) => {
    if (!window.confirm(`确定要删除文章《${articleTitle}》吗？此操作不可恢复。`)) {
      return;
    }

    try {
      await deleteArticle(articleId);
      // 删除成功，刷新列表
      if (onDelete) {
        onDelete();
      } else {
        window.location.reload();
      }
    } catch (error) {
      alert('删除失败：' + error.message);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>文章列表</h1>
        <Link to="/article/create" style={styles.createButton}>
          ➕ 创建新文章
        </Link>
      </div>
      
      {articles.length === 0 ? (
        <div style={styles.empty}>
          <p>暂无文章</p>
          <Link to="/article/create" style={styles.createLink}>
            创建第一篇文章
          </Link>
        </div>
      ) : (
        <div style={styles.list}>
          {articles.map((article) => (
            <article key={article.id} style={styles.article}>
              <Link 
                to={`/article/${article.id}`} 
                style={styles.articleLink}
              >
                <h2 style={styles.articleTitle}>{article.title}</h2>
              </Link>
              
              <div style={styles.meta}>
                <span style={styles.author}>作者：{article.author || '匿名'}</span>
                <span style={styles.date}>
                  {formatDate(article.created_at)}
                </span>
              </div>
              
              {/* 文章摘要 */}
              {article.content && (
                <p style={styles.excerpt}>
                  {article.content.length > 100
                    ? `${article.content.substring(0, 100)}...`
                    : article.content}
                </p>
              )}
              
              <div style={styles.actions}>
                <Link 
                  to={`/article/${article.id}`} 
                  style={styles.readMore}
                >
                  阅读全文 →
                </Link>
                <div style={styles.actionButtons}>
                  <button
                    onClick={() => navigate(`/article/${article.id}/edit`)}
                    style={styles.editButton}
                  >
                    编辑
                  </button>
                  <button
                    onClick={() => handleDelete(article.id, article.title)}
                    style={styles.deleteButton}
                  >
                    删除
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

// 样式对象（在原有样式基础上添加）
const styles = {
  container: {
    width: '100%'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem'
  },
  title: {
    fontSize: '2rem',
    margin: 0,
    color: '#2c3e50',
    borderBottom: '3px solid #3498db',
    paddingBottom: '0.5rem',
    flex: 1
  },
  createButton: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#27ae60',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'background-color 0.3s',
    marginLeft: '1rem'
  },
  empty: {
    textAlign: 'center',
    padding: '3rem',
    color: '#7f8c8d'
  },
  createLink: {
    display: 'inline-block',
    marginTop: '1rem',
    color: '#3498db',
    textDecoration: 'none',
    fontSize: '1.1rem'
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem'
  },
  article: {
    backgroundColor: '#fff',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    transition: 'box-shadow 0.3s',
    border: '1px solid #e0e0e0'
  },
  articleLink: {
    textDecoration: 'none',
    color: 'inherit'
  },
  articleTitle: {
    fontSize: '1.5rem',
    margin: '0 0 1rem 0',
    color: '#2c3e50',
    cursor: 'pointer',
    transition: 'color 0.3s'
  },
  meta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
    fontSize: '0.9rem',
    color: '#7f8c8d'
  },
  author: {
    fontWeight: '500'
  },
  date: {
    color: '#95a5a6'
  },
  excerpt: {
    color: '#555',
    lineHeight: '1.6',
    marginBottom: '1rem'
  },
  actions: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '1rem',
    paddingTop: '1rem',
    borderTop: '1px solid #e0e0e0'
  },
  readMore: {
    display: 'inline-block',
    color: '#3498db',
    textDecoration: 'none',
    fontWeight: '500',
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
  }
};

export default ArticleList;