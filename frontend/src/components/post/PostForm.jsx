import { useState, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import './PostForm.css';

const MAX = 500;

const PostForm = ({ onPost }) => {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const textareaRef = useRef(null);
  const fileRef = useRef(null);

  const remaining = MAX - content.length;

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be under 5MB');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result);
      setImageBase64(reader.result);
      setError('');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const removeImage = () => {
    setImagePreview(null);
    setImageBase64(null);
  };

  const handleSubmit = async () => {
    if (!content.trim() && !imageBase64) return;
    if (remaining < 0) return;
    setLoading(true);
    setError('');
    try {
      await onPost(content.trim(), imageBase64);
      setContent('');
      setImagePreview(null);
      setImageBase64(null);
      textareaRef.current?.focus();
    } catch (err) {
      setError(err.message || 'Failed to post');
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleSubmit();
  };

  return (
    <div className="post-form">
      <div className="post-form-inner">
        <Avatar src={user?.profile?.avatarUrl} alt={user?.username} size="md" />
        <div className="post-form-body">

          <textarea
            ref={textareaRef}
            className="post-textarea"
            placeholder="What's on your mind?"
            value={content}
            onChange={e => setContent(e.target.value)}
            onKeyDown={handleKey}
            rows={3}
            aria-label="Post content"
          />

          {imagePreview && (
            <div className="post-image-preview">
              <img src={imagePreview} alt="Preview" />
              <button
                className="post-image-remove"
                onClick={removeImage}
                type="button"
                aria-label="Remove image"
              >
                ✕
              </button>
            </div>
          )}

          {error && (
            <span className="post-error">{error}</span>
          )}

          <div className="post-form-divider" />

          <div className="post-form-footer">
            <div className="post-form-left">
              <button
                className="post-media-btn"
                onClick={() => fileRef.current?.click()}
                title="Add photo"
                type="button"
              >
                🖼
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageSelect}
                style={{ display: 'none' }}
              />
            </div>

            <div className="post-form-right">
              <span className={`post-char-count ${remaining < 50 ? 'warn' : ''} ${remaining < 0 ? 'over' : ''}`}>
                {remaining} remaining
              </span>
              <Button
                onClick={handleSubmit}
                loading={loading}
                disabled={(!content.trim() && !imageBase64) || remaining < 0}
                size="sm"
              >
                Post
              </Button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PostForm;