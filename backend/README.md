# QueryNEST Backend (TypeScript)

This is the Express-based API for QueryNEST, written in TypeScript and configured to run using the ultra-fast, low-RAM `tsx` compiler.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```
*(Make sure `tsx` and `typescript` are successfully installed. If you encounter file locks on Windows, run a clean install).*

### 2. Configure Environment
Create a `.env` file from the example:
```bash
cp .env.example .env
```
Ensure `MONGO_URI` points to a running MongoDB database.

### 3. Start Development Server (using `tsx watch`)
```bash
npm run dev
```
Starts backend using `tsx` watcher at `http://localhost:5000`.

### 4. Start Production Server
```bash
npm start
```
Runs the server once using `tsx`.

---

## 📂 Code Structure
- **`src/config/db.ts`**: Initializes connection to MongoDB using Mongoose.
- **`src/models/Article.ts`**: Typed Article schema document (`IArticle`).
- **`src/controllers/articleController.ts`**: Primary API handlers containing Redis caching challenges.
- **`src/routes/articleRoutes.ts`**: Rest API router boundaries.
- **`src/middleware/errorHandler.ts`**: Custom typed JSON error interceptor.
- **`src/app.ts`**: Express application framework setup.
- **`src/server.ts`**: Main bootstrapper loading configuration variables and running the listener.

---

## 📡 API Endpoints

All endpoints are mapped to `/api/articles`:

- `POST /api/articles` - Create new article
- `GET /api/articles` - List all articles
- `GET /api/articles/search?q=<keyword>` - Search by keyword **(Redis Integration Target)**
- `GET /api/articles/:id` - Fetch single article by MongoDB ID
- `DELETE /api/articles/:id` - Delete an article by ID
- `DELETE /api/articles` - Deletes all articles (reset database)
