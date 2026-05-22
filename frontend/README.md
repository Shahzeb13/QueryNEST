# QueryNEST Frontend

This is the high-fidelity React frontend client built with Vite and designed with a premium custom CSS dark theme. It queries the backend API to showcase search timings, database listings, and caching stats.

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
Ensure `VITE_API_URL` points to your backend instance (defaults to `http://localhost:5000/api`).

### 3. Start Development Server
```bash
npm run dev
```
Launches the Vite client dashboard at `http://localhost:5173`. Open this URL in your web browser!

### 4. Build for Production
```bash
npm run build
```

---

## 🎨 Design System & Codebase
- **`src/api/axios.js`**: Initialized Axios client pointing to the backend.
- **`src/components/ArticleForm.jsx`**: Responsive form to publish articles.
- **`src/components/SearchArticles.jsx`**: Caching playground with database/cache hit status and search speed (ms) counter.
- **`src/components/ArticleList.jsx`**: Visual lists of database contents, with individual deletions and a global reset purge.
- **`src/App.jsx`**: Dashboard assembly.
- **`src/index.css`**: Harmonious deep dark theme with animations and blur overlays.
