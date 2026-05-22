import { Request, Response, NextFunction } from 'express';
import Article, { IArticle } from '../models/Article';

/**
 * @desc    Create a new article
 * @route   POST /api/articles
 * @access  Public
 */
export const createArticle = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { title, content, tags } = req.body;

    // Basic validation
    if (!title || !content) {
      res.status(400);
      throw new Error('Please provide both a title and content.');
    }

    // Process tags (trim spaces, ensure it is an array)
    let processedTags: string[] = [];
    if (Array.isArray(tags)) {
      processedTags = tags.map((tag: string) => tag.trim()).filter(Boolean);
    } else if (typeof tags === 'string') {
      processedTags = tags.split(',').map((tag: string) => tag.trim()).filter(Boolean);
    }

    const article: IArticle = await Article.create({
      title,
      content,
      tags: processedTags
    });

    // NOTE: When caching is implemented, you should invalidate your search caches
    // here to ensure clients don't read stale data (Cache Invalidation).

    res.status(201).json({
      success: true,
      message: 'Article created successfully!',
      data: article
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all articles from MongoDB
 * @route   GET /api/articles
 * @access  Public
 */
export const getArticles = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const articles: IArticle[] = await Article.find().sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: articles.length,
      data: articles
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Search articles by title, content, or tags using regex matching
 * @route   GET /api/articles/search
 * @access  Public
 */
export const searchArticles = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const keyword = req.query.q as string;

    if (!keyword) {
      res.status(400);
      throw new Error('Please provide a search keyword using ?q=keyword');
    }

    // ==========================================
    // Redis Caching Integration Playground
    // ==========================================
    // TODO: Check Redis cache here
    // e.g. const cachedData = await redisClient.get(`search:q:${keyword}`);
    
    // TODO: If cache hit, return cached results
    // e.g. 
    // if (cachedData) {
    //   const parsedResults = JSON.parse(cachedData);
    //   return res.status(200).json({
    //     source: 'cache',
    //     count: parsedResults.length,
    //     results: parsedResults
    //   });
    // }

    console.log(`🔍 DB Cache Miss! Searching MongoDB for keyword: "${keyword}"`);

    // Perform case-insensitive search across title, content, and tags
    const searchRegex = new RegExp(keyword, 'i');
    const results: IArticle[] = await Article.find({
      $or: [
        { title: searchRegex },
        { content: searchRegex },
        { tags: { $in: [searchRegex] } }
      ]
    }).sort({ createdAt: -1 });

    // TODO: If cache miss, query MongoDB (done above) and store result in Redis
    // e.g. await redisClient.setEx(`search:q:${keyword}`, 60, JSON.stringify(results));

    // Currently returns "source": "database". Later you will return "cache" on cache hits.
    res.status(200).json({
      source: 'database',
      count: results.length,
      results: results
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get a single article by MongoDB ID
 * @route   GET /api/articles/:id
 * @access  Public
 */
export const getArticleById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      res.status(404);
      throw new Error(`Article not found with id: ${req.params.id}`);
    }

    res.status(200).json({
      success: true,
      data: article
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a single article by ID
 * @route   DELETE /api/articles/:id
 * @access  Public
 */
export const deleteArticle = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      res.status(404);
      throw new Error(`Article not found with id: ${req.params.id}`);
    }

    await Article.findByIdAndDelete(req.params.id);

    // NOTE: Invalidate your Redis cache queries here upon article deletion

    res.status(200).json({
      success: true,
      message: 'Article deleted successfully!'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete all articles (for easy testing reset)
 * @route   DELETE /api/articles
 * @access  Public
 */
export const deleteAllArticles = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await Article.deleteMany({});

    // NOTE: Flush or clear all Redis caches here during database reset

    res.status(200).json({
      success: true,
      message: `All articles deleted successfully! Total cleared: ${result.deletedCount}`
    });
  } catch (error) {
    next(error);
  }
};
