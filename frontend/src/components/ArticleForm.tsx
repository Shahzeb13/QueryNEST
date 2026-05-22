import React, { useState, FormEvent } from 'react';
import apiClient from '../api/axios';

interface ArticleFormProps {
  onArticleCreated: () => void;
}

interface MessageState {
  text: string;
  type: 'success' | 'error' | '';
}

/**
 * ArticleForm Component
 * Renders a glassmorphic input form to submit new articles to MongoDB.
 * Triggers a callback to update listed articles on successful creation.
 */
const ArticleForm: React.FC<ArticleFormProps> = ({ onArticleCreated }) => {
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [tags, setTags] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<MessageState>({ text: '', type: '' });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      setMessage({ text: 'Title and Content are required fields.', type: 'error' });
      return;
    }

    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      // Split tags by comma, trim white spaces, and filter empty strings
      const tagsArray: string[] = tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean);

      const response = await apiClient.post('/articles', {
        title: title.trim(),
        content: content.trim(),
        tags: tagsArray,
      });

      if (response.data.success) {
        setMessage({ text: '🎉 Article published successfully!', type: 'success' });
        setTitle('');
        setContent('');
        setTags('');
        
        // Notify parent to reload lists
        onArticleCreated();

        // Auto-clear success message after 3 seconds
        setTimeout(() => {
          setMessage({ text: '', type: '' });
        }, 3000);
      }
    } catch (error: any) {
      const errorMsg = error.response?.data?.message || 'Failed to submit article. Try again!';
      setMessage({ text: `❌ ${errorMsg}`, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel">
      <h2 className="section-title">
        📝 Publish Article
      </h2>

      {message.text && (
        <div className={`alert alert-${message.type}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Article Title</label>
          <input
            id="title"
            type="text"
            placeholder="e.g. Master Redis in 10 Minutes"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Content Body</label>
          <textarea
            id="content"
            placeholder="Write your article content here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            disabled={loading}
            rows={5}
          />
        </div>

        <div className="form-group">
          <label htmlFor="tags">Tags (comma separated)</label>
          <input
            id="tags"
            type="text"
            placeholder="e.g. database, redis, backend, webdev"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            disabled={loading}
          />
          <div className="tags-info">Press comma [,] to add separate tags.</div>
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Publishing...' : 'Publish to MongoDB'}
        </button>
      </form>
    </div>
  );
};

export default ArticleForm;
