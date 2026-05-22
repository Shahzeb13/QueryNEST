import React, { useState } from 'react';
import ArticleForm from './components/ArticleForm';
import SearchArticles from './components/SearchArticles';
import ArticleList from './components/ArticleList';

/**
 * Main App Component
 * Orchestrates layout and synchronizes article actions.
 */
const App: React.FC = () => {
  // A simple toggle key to broadcast database updates to components
  const [refreshKey, setRefreshKey] = useState<number>(0);

  const triggerRefresh = (): void => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="app-container">
      {/* Brand Header */}
      <header>
        <div className="logo-container">
          <span className="logo-badge">NEST</span>
          <span style={{ fontSize: '1.2rem', fontWeight: 600, color: 'rgba(255,255,255,0.7)', letterSpacing: '0.05em' }}>
            LEARNING LAB
          </span>
        </div>
        <h1 className="brand-title">QueryNEST</h1>
        <p className="brand-subtitle">
          A high-performance practice laboratory for mastering backend database caching. 
          Create articles in MongoDB, query them in real-time, and implement your Redis caching layer!
        </p>
      </header>

      {/* Main Grid Layout */}
      <main className="dashboard-grid">
        
        {/* Left Column: Input Form & Guidance */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <ArticleForm onArticleCreated={triggerRefresh} />
          
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.75rem', fontSize: '1.1rem' }}>
              📚 Caching Challenge Goal
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'hsl(var(--text-secondary))', lineHeight: '1.6' }}>
              Currently, search queries map directly to MongoDB. Your goal is to install <code>redis</code>, 
              initialize a Redis client inside your backend, and fetch cached results on search repeats.
            </p>
            <ol style={{ fontSize: '0.82rem', color: 'hsl(var(--text-secondary))', paddingLeft: '1.25rem', marginTop: '0.75rem', lineHeight: '1.8' }}>
              <li>Run <code>npm install redis</code> in the backend.</li>
              <li>Open <code>backend/src/controllers/articleController.ts</code>.</li>
              <li>Complete the <code>TODO</code> blocks in <code>searchArticles</code>.</li>
              <li>Invalidate the cache when adding/deleting items.</li>
            </ol>
          </div>
        </div>

        {/* Right Column: Search Sandbox & Database Entries */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <SearchArticles />
          <ArticleList refreshTrigger={refreshKey} onRefreshNeeded={triggerRefresh} />
        </div>

      </main>

      {/* Footer */}
      <footer style={{ marginTop: '5rem', textAlign: 'center', fontSize: '0.78rem', color: 'hsl(var(--text-muted))' }}>
        <p>QueryNEST Cache Learning Playground • Designed with ❤️ for pair backend-frontend mastery.</p>
      </footer>
    </div>
  );
}

export default App;
