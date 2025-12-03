import React, { useState, useEffect } from 'react';

/**
 * 文章表单组件
 * 用于创建和编辑文章
 */
const ArticleForm = ({ article = null, onSubmit, onCancel, isLoading = false }) => {
  const [title, setTitle] = useState(article?.title || '');
  const [content, setContent] = useState(article?.content || '');
  const [author, setAuthor] = useState(article?.author || '');
  const [errors, setErrors] = useState({});

  // 当article变化时更新表单
  useEffect(() => {
    if (article) {
      setTitle(article.title || '');
      setContent(article.content || '');
      setAuthor(article.author || '');
    }
  }, [article]);

  // 表单验证
  const validate = () => {
    const newErrors = {};
    
    if (!title.trim()) {
      newErrors.title = '标题不能为空';
    }
    
    if (!content.trim()) {
      newErrors.content = '内容不能为空';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 提交表单
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    const articleData = {
      title: title.trim(),
      content: content.trim(),
      author: author.trim() || '匿名',
    };

    onSubmit(articleData);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2 style={styles.title}>
        {article ? '编辑文章' : '创建新文章'}
      </h2>

      {/* 标题输入 */}
      <div style={styles.field}>
        <label style={styles.label}>
          标题 <span style={styles.required}>*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="请输入文章标题"
          style={{
            ...styles.input,
            ...(errors.title ? styles.inputError : {})
          }}
          disabled={isLoading}
        />
        {errors.title && (
          <span style={styles.errorText}>{errors.title}</span>
        )}
      </div>

      {/* 作者输入 */}
      <div style={styles.field}>
        <label style={styles.label}>作者</label>
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="请输入作者名称（可选）"
          style={styles.input}
          disabled={isLoading}
        />
      </div>

      {/* 内容输入 */}
      <div style={styles.field}>
        <label style={styles.label}>
          内容 <span style={styles.required}>*</span>
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="请输入文章内容"
          rows={15}
          style={{
            ...styles.textarea,
            ...(errors.content ? styles.inputError : {})
          }}
          disabled={isLoading}
        />
        {errors.content && (
          <span style={styles.errorText}>{errors.content}</span>
        )}
      </div>

      {/* 按钮组 */}
      <div style={styles.buttonGroup}>
        <button
          type="button"
          onClick={onCancel}
          style={styles.cancelButton}
          disabled={isLoading}
        >
          取消
        </button>
        <button
          type="submit"
          style={styles.submitButton}
          disabled={isLoading}
        >
          {isLoading ? '提交中...' : (article ? '更新文章' : '创建文章')}
        </button>
      </div>
    </form>
  );
};

// 样式对象
const styles = {
  form: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    border: '1px solid #e0e0e0',
    maxWidth: '800px',
    margin: '0 auto'
  },
  title: {
    fontSize: '1.8rem',
    marginBottom: '2rem',
    color: '#2c3e50',
    borderBottom: '2px solid #3498db',
    paddingBottom: '0.5rem'
  },
  field: {
    marginBottom: '1.5rem'
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    fontSize: '1rem',
    fontWeight: '500',
    color: '#2c3e50'
  },
  required: {
    color: '#e74c3c'
  },
  input: {
    width: '100%',
    padding: '0.75rem',
    fontSize: '1rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    boxSizing: 'border-box',
    transition: 'border-color 0.3s'
  },
  textarea: {
    width: '100%',
    padding: '0.75rem',
    fontSize: '1rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    resize: 'vertical',
    transition: 'border-color 0.3s'
  },
  inputError: {
    borderColor: '#e74c3c'
  },
  errorText: {
    display: 'block',
    color: '#e74c3c',
    fontSize: '0.875rem',
    marginTop: '0.25rem'
  },
  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'flex-end',
    marginTop: '2rem'
  },
  cancelButton: {
    padding: '0.75rem 2rem',
    backgroundColor: '#95a5a6',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'background-color 0.3s'
  },
  submitButton: {
    padding: '0.75rem 2rem',
    backgroundColor: '#3498db',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    fontWeight: '500'
  }
};

export default ArticleForm;