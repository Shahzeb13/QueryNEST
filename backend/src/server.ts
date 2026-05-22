// Load environment variables early before other modules import them
import 'dotenv/config';

import app from './app';
import connectDB from './config/db';
import { initRedis } from './services/redisService';



connectDB();
initRedis();

const PORT: string | number = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`🚀 QueryNEST API Server running in ${process.env.NODE_ENV || 'development'} mode (TypeScript)`);
  console.log(`📡 Local Access: http://localhost:${PORT}`);
  console.log(`👉 Primary API Endpoint: http://localhost:${PORT}/api/articles`);
});

// Handle unhandled promise rejections gracefully
process.on('unhandledRejection', (err: any) => {
  console.error(`💥 Unhandled Promise Rejection: ${err.message}`);
  // Close server & exit process
  server.close(() => process.exit(1));
});

