# QueryNEST Backend

This is the Express-based API for QueryNEST, connected to MongoDB and equipped with Redis caching placeholders.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create a `.env` file from the example:
```bash
cp .env.example .env
```
Ensure `MONGO_URI` points to a running MongoDB database.

### 3. Start Development Server
```bash
npm run dev
```
Starts backend using `nodemon` at `http://localhost:5000`.

### 4. Start Production Server
```bash
npm start
```

---

## 📂 Code Structure
- **`src/config/db.js`**: Initializes connection to MongoDB.
- **`src/models/Article.js`**: Article structure schema using Mongoose.
- **`src/controllers/articleController.js`**: Primary handler methods containing Redis Caching challenges.
- **`src/routes/articleRoutes.js`**: Rest API route mappings.
- **`src/middleware/errorHandler.js`**: Global JSON error treatment pipeline.
- **`src/app.js`**: Configures global middleware and router bindings.
- **`src/server.js`**: The main bootstrap file loading configuration variables.

---

## 📡 API Endpoints

All endpoints are mapped to `/api/articles`:

- `POST /api/articles` - Create new article
- `GET /api/articles` - List all articles
- `GET /api/articles/search?q=<keyword>` - Search by keyword **(Redis Integration Target)**
- `GET /api/articles/:id` - Fetch single article by MongoDB ID
- `DELETE /api/articles/:id` - Delete an article by ID
- `DELETE /api/articles` - Deletes all articles (reset database)
