import React, { useState, useEffect, FormEvent } from 'react';
import apiClient from '../api/axios';

interface Article {
  _id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

interface SearchResponse {
  source: 'database' | 'cache';
  count: number;
  results: Article[];
}

/**
 * SearchArticles Component
 * Demonstrates query-level database scanning.
 * Calculates response speed (latency) to contrast MongoDB and Redis execution speeds.
 */
const SearchArticles: React.FC = () => {
  const [keyword, setKeyword] = useState<string>('');
  const [results, setResults] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [source, setSource] = useState<'database' | 'cache'>('database');
  const [count, setCount] = useState<number>(0);
  const [latency, setLatency] = useState<number | null>(null);
  const [error, setError] = useState<string>('');

  // Debounced search trigger for elegant instant searches
  useEffect(() => {
    if (!keyword.trim()) {
      setResults([]);
      setCount(0);
      setLatency(null);
      setError('');
      return;
    }

    const delayDebounceFn = setTimeout(() => {
      executeSearch();
    }, 400); // 400ms debounce

    return () => clearTimeout(delayDebounceFn);
  }, [keyword]);

  const executeSearch = async (e?: FormEvent<HTMLFormElement>): Promise<void> => {
    if (e) e.preventDefault();
    if (!keyword.trim()) return;

    setLoading(true);
    setError('');

    const startTime = performance.now(); // Track precise execution start

    try {
      const response = await apiClient.get<SearchResponse>(
        `/articles/search?q=${encodeURIComponent(keyword)}`
      );
      
      const endTime = performance.now(); // Track precise execution end
      setLatency(Math.round(endTime - startTime));

      setSource(response.data.source || 'database');
      setCount(response.data.count || 0);
      setResults(response.data.results || []);
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || 'Search execution failed.';
      setError(errorMsg);
      setResults([]);
      setLatency(null);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr: string): string => {
    return new Date(dateStr).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="glass-panel">
      <h2 className="section-title">
        🔍 Query & Caching Sandbox
      </h2>

      <form onSubmit={executeSearch} className="search-container">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Type keyword (e.g. redis, mongodb, node)..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
        </div>
        <button type="submit" className="btn-search" disabled={loading}>
          Search
        </button>
      </form>

      {error && (
        <div className="alert alert-error">
          ⚠️ {error}
        </div>
      )}

      {keyword.trim() && (
        <div className="search-meta-panel">
          <div>
            <span>Found: </span>
            <strong>{count} {count === 1 ? 'article' : 'articles'}</strong>
          </div>

          {latency !== null && (
            <div>
              <span>Latency: </span>
              <strong style={{ color: latency < 15 ? '#00e676' : '#ffb74d' }}>
                {latency} ms
              </strong>
            </div>
          )}

          <div className="badge-group">
            <span>Source:</span>
            <span className={`badge badge-${source}`}>
              {source === 'cache' ? '⚡ Memory Cache' : '🗄️ Database'}
            </span>
          </div>
        </div>
      )}

      <div className="search-results-flow">
        {loading ? (
          // Skeleton Loaders
          [1, 2].map((i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton-text title"></div>
              <div className="skeleton-text body"></div>
              <div className="skeleton-text meta"></div>
            </div>
          ))
        ) : results.length > 0 ? (
          results.map((article) => (
            <div key={article._id} className="article-card">
              <div className="card-header-row">
                <h3>{article.title}</h3>
              </div>
              <p className="article-body">{article.content}</p>
              <div className="card-footer-row">
                <div className="tag-cloud">
                  {article.tags.map((tag, index) => (
                    <span key={index} className="tag-pill">#{tag}</span>
                  ))}
                </div>
                <span className="article-date">
                  {formatDate(article.createdAt)}
                </span>
              </div>
            </div>
          ))
        ) : keyword.trim() ? (
          <div className="empty-state">
            <span>📭</span>
            No articles match "{keyword}"
          </div>
        ) : (
          <div className="empty-state" style={{ border: 'none', background: 'transparent' }}>
            <span>💡</span>
            Type in the search box to query the API.
            <div style={{ fontSize: '0.8rem', marginTop: '0.5rem', color: 'rgba(255,255,255,0.4)' }}>
              (Debounced instant search takes action after typing)
            </div>
          </div>
        )}
      </div>

      <div className="info-box">
        <p>
          💡 <strong>Redis Testing:</strong> Type a keyword. The source will show <strong>DATABASE</strong>. 
          When you implement Redis, repeated searches will hit <strong>MEMORY CACHE</strong> with near-zero latency (~1-2 ms)!
        </p>
      </div>
    </div>
  );
};

export default SearchArticles;
