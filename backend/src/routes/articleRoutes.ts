import express, { Router } from 'express';
import {
  createArticle,
  getArticles,
  searchArticles,
  getArticleById,
  deleteArticle,
  deleteAllArticles,
} from '../controllers/articleController';

const router: Router = express.Router();

// Routes mounted at /api/articles
router.route('/')
  .get(getArticles)
  .post(createArticle)
  .delete(deleteAllArticles);

router.route('/search')
  .get(searchArticles);

router.route('/:id')
  .get(getArticleById)
  .delete(deleteArticle);

export default router;
