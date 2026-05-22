import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import articleRoutes from './routes/articleRoutes';
import errorHandler from './middleware/errorHandler';

const app: Application = express();

// Enable Cross-Origin Resource Sharing (CORS) so our Vite frontend can query the API
app.use(cors());

// Parse incoming request payloads as JSON
app.use(express.json());

// API Health check / Base greeting
app.get('/api', (req: Request, res: Response) => {
  res.status(200).json({
    message: 'Welcome to the QueryNEST API! MongoDB connection is online.',
    docs: '/api/articles'
  });
});

// Mount article routes at /api/articles
app.use('/api/articles', articleRoutes);

// Fallback for 404 Route Not Found
app.use((req: Request, res: Response, next: NextFunction) => {
  res.status(404);
  const error = new Error(`Route Not Found - ${req.originalUrl}`);
  next(error);
});

// Centralized error handler middleware
app.use(errorHandler);

export default app;
