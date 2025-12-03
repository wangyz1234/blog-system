const API_BASE_URL = '/api';

/**
 * 获取所有文章列表
 * @returns {Promise} 返回文章列表
 */
export const fetchArticles = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/articles`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.success) {
      return data.data || [];
    } else {
      throw new Error(data.error || '获取文章列表失败');
    }
  } catch (error) {
    console.error('获取文章列表错误：', error);
    throw error;
  }
};

/**
 * 根据ID获取单篇文章
 * @param {number} id - 文章ID
 * @returns {Promise} 返回文章详情
 */
export const fetchArticleById = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/articles/${id}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('文章不存在');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.success) {
      return data.data;
    } else {
      throw new Error(data.error || '获取文章失败');
    }
  } catch (error) {
    console.error('获取文章详情错误：', error);
    throw error;
  }
};

/**
 * 创建新文章
 * @param {Object} articleData - 文章数据 { title, content, author }
 * @returns {Promise} 返回创建的文章
 */
export const createArticle = async (articleData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/articles/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(articleData),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.success) {
      return data.data;
    } else {
      throw new Error(data.error || '创建文章失败');
    }
  } catch (error) {
    console.error('创建文章错误：', error);
    throw error;
  }
};

/**
 * 更新文章
 * @param {number} id - 文章ID
 * @param {Object} articleData - 文章数据 { newTitle, newContent, newAuthor }
 * @returns {Promise} 返回更新后的文章
 */
export const updateArticle = async (id, articleData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/articles/change/${id}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(articleData),
    });
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('文章不存在');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.success) {
      return data.data;
    } else {
      throw new Error(data.error || '更新文章失败');
    }
  } catch (error) {
    console.error('更新文章错误：', error);
    throw error;
  }
};

/**
 * 删除文章
 * @param {number} id - 文章ID
 * @returns {Promise} 返回删除结果
 */
export const deleteArticle = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/articles/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('文章不存在');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.success) {
      return true;
    } else {
      throw new Error(data.error || '删除文章失败');
    }
  } catch (error) {
    console.error('删除文章错误：', error);
    throw error;
  }
};