const express = require('express');
const router = express.Router();

const articleController = require('../controllers/articleController');

// 获得文章列表
router.get('/', articleController.getAllArticles);
// 获得文章详情
router.get('/:id', articleController.getArticleById);
// 新增文章
router.post('/add', articleController.createArticle);
// 修改文章
router.post('/change/:id', articleController.updateArticle);
// 删除文章
router.delete('/:id', articleController.deleteArticle);

module.exports = router;