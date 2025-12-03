const db = require('../config/database');

// 获得文章列表
const getAllArticles = (req, res) => {
  // SQL 查询语句：从 articles 表获取所有文章，按创建时间倒序排列
  const query = 'SELECT * FROM articles ORDER BY created_at DESC';
  
  // 执行数据库查询
  db.query(query, (error, results) => {
    if (error) {
      // 如果查询出错，返回500错误
      console.error('数据库查询错误：', error);
      return res.status(500).json({
        success: false,
        message: '获取文章列表失败',
        error: error.message
      });
    }
    
    // 查询成功，返回文章列表
    res.json({
      success: true,
      message: '获取文章列表成功',
      data: results,
      count: results.length
    });
  });
};

// 获得文章详情
const getArticleById = (req, res) => {
  try {
    const articleId = parseInt(req.params.id);

    const query = 'SELECT * FROM articles WHERE id = ?';

    db.query(query, [articleId], (error, article) => {
      if (error) {
        console.error('数据库查询错误：', error);
        return res.status(500).json({
          success: false,
          message: '获取文章详情失败',
          error: error.message
        });
      }
      res.json({
        success: true,
        message: 'success',
        data: article[0]
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取文章详情失败',
      error: error.message
    });
  }
};

// 新增文章
const createArticle = (req, res) => {
  try {
    const {title, content, author } = req.body;
  
    if(!title || !content) {
      return res.status(400).json({
        success: false,
        message: '新增文章失败',
        error: '缺少标题或内容'
      });
    }

    const query = 'INSERT INTO articles (title, content, author, created_at) VALUES (?, ?, ?, NOW())'

    db.query(query, [title, content, author || '匿名'], (error, result) => {
      if (error) {
        console.error('数据库新增错误：', error);
        return res.status(500).json({
          success: false,
          message: '新增文章失败',
          error: error.message
        });
      }
      
      // ✅ 获取刚插入的文章ID
      const insertId = result.insertId;
      
      // ✅ 查询刚创建的文章（返回完整数据）
      db.query('SELECT * FROM articles WHERE id = ?', [insertId], (error, articleResults) => {
        if (error) {
          console.error('查询新文章错误：', error);
          // 即使查询失败，也返回成功（因为已经插入）
          return res.status(201).json({
            success: true,
            message: 'success',
            data: {
              id: insertId,
              title,
              content,
              author: author || '匿名'
            }
          });
        }
        
        // ✅ 返回创建的文章数据
        res.status(201).json({
          success: true,
          message: 'success',
          data: articleResults[0]  // 返回完整的文章对象
        });
      });
    });
  } catch(error) {
    console.error('创建文章错误：', error);
    res.status(500).json({
      success: false,
      message: '新增文章失败',
      error: error.message
    });
  }
};

// 修改文章
const updateArticle = (req, res) => {
  try {
    const articleId = parseInt(req.params.id);
    const {title, content, author} = req.body;
    
    if(!title && !content) {
      return res.status(400).json({
        success: false,
        message: '修改文章失败',
        error: '缺少修改的标题或内容'
      });
    }

    const query = 'UPDATE articles SET title = ?, content = ?, author = ? WHERE id = ?';
    db.query(query, [title, content, author|| '匿名', articleId], (error, result) => {
      if(error) {
        return res.status(404).json({
          success: false,
          message: '修改文章失败',
          error: error.message
        });
      }
      res.json({
        success: true,
        message: '修改文章成功',
      });
    });
  } catch(error) {
    res.status(500).json({
      success: false,
      message: '修改文章失败',
      error: error.message
    });
  }
};

// 删除文章
const deleteArticle = (req, res) => {
  try {
    const articleId = parseInt(req.params.id);

    const query = 'DELETE FROM articles WHERE id = ?'

    db.query(query, [articleId], (error, result) => {
      if(error) {
        return res.status(404).json({
          success: false,
          message: '删除文章失败',
          error: '未找到对应博客'
        });
      }
      res.json({
        success: true,
        message: '删除文章成功'
      });
    });
  } catch(error) {
    res.status(500).json({
      success: false,
      message: '删除文章失败',
      error: error.message
    });
  }
};

module.exports = {
  getAllArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle
};