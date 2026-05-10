import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { postService } from '../../services/post.service';
import Avatar from '../ui/Avatar';
import './Comment.css';

const CommentForm = ({ postId, onCommentAdded }) => {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!content.trim()) return;
    setLoading(true);
    setError('');
    try {
      const comment = await postService.addComment(postId, content.trim());
      setContent('');
      onCommentAdded?.(comment);
    } catch (err) {
      setError(err.message || 'Failed to post comment');
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <div className="comment-form">
        <Avatar src={user?.profile?.avatarUrl} alt={user?.username} size="sm" />
        <textarea
          className="comment-input"
          placeholder="Write a comment…"
          value={content}
          onChange={e => setContent(e.target.value)}
          onKeyDown={handleKey}
          rows={1}
          disabled={loading}
        />
        <button
          className="comment-submit-btn"
          onClick={handleSubmit}
          disabled={loading || !content.trim()}
        >
          {loading ? '…' : 'Post'}
        </button>
      </div>
      {error && <span style={{ fontSize: '0.72rem', color: '#e06c75', paddingLeft: '44px' }}>{error}</span>}
    </div>
  );
};

export default CommentForm;