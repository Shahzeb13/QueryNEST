# QueryNEST - Redis Caching Practice Project

Welcome to **QueryNEST**, a full-stack article publishing and search engine mockup designed specifically to practice backend database caching!

This repository contains a fully functional Node.js/Express backend paired with MongoDB, and a beautiful, high-fidelity React frontend created with Vite. Crucially, **the caching layer is left completely unimplemented**. This is your playground to learn, implement, and master Redis caching!

---

## Folder Structure

```
cached-search-practice/
├── backend/       # Express.js API connected to MongoDB (with Redis TODOs)
├── frontend/      # React client with modern Glassmorphic Dark UI
└── README.md      # Root instructions (This file)
```

---

## 🛠️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally (e.g., `mongodb://localhost:27017`) or a MongoDB Atlas URI.
- [Redis](https://redis.io/) (Only needed when you start implementing the caching layer! Not installed or required for the base project setup).

---

### Step 1: Clone & Configure

Inside the project directories, you'll need to set up environment files.

#### 1. Backend Config
Navigate to the `backend` folder and copy the `.env.example` template:
```bash
cd backend
cp .env.example .env
```
Open `backend/.env` and verify the values:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/querynest
```

#### 2. Frontend Config
Navigate to the `frontend` folder and copy the `.env.example` template:
```bash
cd ../frontend
cp .env.example .env
```
Open `frontend/.env` and verify the values:
```env
VITE_API_URL=http://localhost:5000/api
```

---

### Step 2: Install and Run

#### Run the Backend
From the root directory or the `backend` folder:
```bash
cd backend
npm install
npm run dev
```
The server will boot up at `http://localhost:5000` using `nodemon` and auto-connect to MongoDB.

#### Run the Frontend
From a new terminal or the `frontend` folder:
```bash
cd frontend
npm install
npm run dev
```
The Vite development server will open at `http://localhost:5173`. Open it in your browser!

---

## 📡 API Reference

All routes are prefixed with `/api`.

| HTTP Method | Endpoint | Request Body | Description |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/articles` | `{ title: string, content: string, tags: string[] }` | Creates a new article in MongoDB. |
| **GET** | `/api/articles` | None | Returns all articles from the database. |
| **GET** | `/api/articles/search?q=keyword` | None | **Primary Caching Target.** Searches title, content, or tags for `keyword`. |
| **GET** | `/api/articles/:id` | None | Returns a single article by its MongoDB Object ID. |
| **DELETE** | `/api/articles/:id` | None | Deletes a single article by ID. |
| **DELETE** | `/api/articles` | None | Deletes all articles. Used to reset the practice database. |

---

## 🎯 Caching Practice TODO

Your primary objective in this project is to implement caching inside **`backend/src/controllers/articleController.js`** for the `GET /api/articles/search` route.

### Why this route?
Searching is a resource-intensive database operation. In large-scale apps, searching for the same popular keywords repeatedly can bog down MongoDB. Caching results for quick-access searches dramatically increases performance.

### How to Practice:
1. Open the file [articleController.js](file:///g:/Backend/cached-search-practice/backend/src/controllers/articleController.js).
2. Locate the `searchArticles` controller function. You will find these caching placeholder comments:
   ```javascript
   // TODO: Check Redis cache here
   // TODO: If cache hit, return cached results
   // TODO: If cache miss, query MongoDB and store result in Redis
   ```
3. Install the official Redis package inside the `backend` folder:
   ```bash
   npm install redis
   ```
4. Setup your Redis client inside a new backend module (e.g. `src/config/redis.js`), initialize it, and import it into the controller.
5. Implement the cache check:
   - Use the search query `q` as part of the Redis cache key (e.g. `search:q:${keyword}`).
   - If Redis returns a match, return it instantly to the client and make sure to change the `"source"` field in the response JSON to `"cache"`!
   - If Redis returns `null` (cache miss), query MongoDB, store the stringified result into Redis with an expiration time (TTL) of your choice (e.g., 60 seconds), and return the results with `"source": "database"`.
6. Ensure that when articles are **Created** (`POST /api/articles`), **Deleted** (`DELETE /api/articles/:id`), or **Reset** (`DELETE /api/articles`), you invalidate/clear the search caches in Redis so clients don't see stale search data.

*Now you have a complete local laboratory to inspect database vs. memory performance differences visually on the React dashboard!*
