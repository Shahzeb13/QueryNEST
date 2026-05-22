import React, { useState, useEffect } from 'react';
import apiClient from '../api/axios';

interface Article {
  _id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

interface ArticleListProps {
  refreshTrigger: number;
  onRefreshNeeded?: () => void;
}

interface ArticlesResponse {
  success: boolean;
  count: number;
  data: Article[];
}

/**
 * ArticleList Component
 * Displays the complete set of articles stored in the database.
 * Supports manual refresh, individual deletions, and a global purge.
 */
const ArticleList: React.FC<ArticleListProps> = ({ refreshTrigger, onRefreshNeeded }) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const fetchArticles = async (): Promise<void> => {
    setLoading(true);
    setError('');
    try {
      const response = await apiClient.get<ArticlesResponse>('/articles');
      if (response.data.success) {
        setArticles(response.data.data || []);
      }
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || 'Could not load articles list.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Fetch articles on mount or when the parent triggers a refresh
  useEffect(() => {
    fetchArticles();
  }, [refreshTrigger]);

  const handleDelete = async (id: string): Promise<void> => {
    if (!window.confirm('Are you sure you want to delete this article?')) return;

    try {
      const response = await apiClient.delete(`/articles/${id}`);
      if (response.data.success) {
        // Filter out deleted article or refresh
        fetchArticles();
        if (onRefreshNeeded) onRefreshNeeded();
      }
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || 'Delete operation failed.';
      alert(`⚠️ ${errorMsg}`);
    }
  };

  const handleReset = async (): Promise<void> => {
    const doubleConfirm = window.confirm(
      '⚠️ CRITICAL RESET ⚠️\n\nThis will permanently delete ALL articles in MongoDB! Are you absolutely sure?'
    );
    if (!doubleConfirm) return;

    try {
      const response = await apiClient.delete('/articles');
      if (response.data.success) {
        alert('✅ Database purged successfully!');
        fetchArticles();
        if (onRefreshNeeded) onRefreshNeeded();
      }
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || 'Purging database failed.';
      alert(`⚠️ ${errorMsg}`);
    }
  };

  return (
    <div className="glass-panel">
      <div className="section-actions">
        <h2 className="section-title" style={{ border: 'none', padding: '0', margin: '0' }}>
          🗄️ Database Entries
        </h2>
        <div className="actions-buttons">
          <button onClick={fetchArticles} className="btn-refresh" disabled={loading}>
            🔄 Refresh
          </button>
          <button onClick={handleReset} className="btn-reset" disabled={loading}>
            🔥 Reset All
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-error">
          ⚠️ {error}
        </div>
      )}

      <div className="articles-list-flow">
        {loading ? (
          // List-level Skeleton Loaders
          [1, 2, 3].map((i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton-text title"></div>
              <div className="skeleton-text body" style={{ height: '24px' }}></div>
              <div className="skeleton-text meta"></div>
            </div>
          ))
        ) : articles.length > 0 ? (
          articles.map((article) => (
            <div key={article._id} className="article-card" style={{ padding: '1rem 1.25rem' }}>
              <div className="card-header-row" style={{ marginBottom: '0.25rem' }}>
                <h3 style={{ fontSize: '1.05rem' }}>{article.title}</h3>
                <button
                  onClick={() => handleDelete(article._id)}
                  className="btn-delete"
                  title="Delete article"
                >
                  ✕
                </button>
              </div>
              
              {/* Short snippet of content */}
              <p className="article-body" style={{ fontSize: '0.88rem', marginBottom: '0.75rem', opacity: 0.8 }}>
                {article.content.length > 100
                  ? `${article.content.substring(0, 100)}...`
                  : article.content}
              </p>

              <div className="card-footer-row">
                <div className="tag-cloud">
                  {article.tags.map((tag, index) => (
                    <span key={index} className="tag-pill" style={{ fontSize: '0.68rem', padding: '0.1rem 0.4rem' }}>
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="article-date" style={{ fontSize: '0.68rem' }}>
                  {new Date(article.createdAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <span>🏜️</span>
            MongoDB is currently empty.
            <div style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
              Use the form on the left to publish articles!
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticleList;
