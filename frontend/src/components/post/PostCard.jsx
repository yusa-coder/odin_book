import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../ui/Avatar';
import LikeButton from './LikeButton';
import CommentList from '../comment/CommentList';
import CommentForm from '../comment/CommentForm';
import { formatDate } from '../../utils/formatDate';
import './PostCard.css';

const CommentIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const TrashIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14H6L5 6" />
    <path d="M10 11v6" /><path d="M14 11v6" />
    <path d="M9 6V4h6v2" />
  </svg>
);

const PostCard = ({ post, onToggleLike, onDelete }) => {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [commentCount, setCommentCount] = useState(post.commentCount || 0);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const isOwner = user?.id === post.author?.id;

  const handleCommentAdded = () => {
    setCommentCount(c => c + 1);
    setRefreshTrigger(t => t + 1);
  };

  const handleCommentDeleted = () => {
    setCommentCount(c => Math.max(0, c - 1));
  };

  return (
    <article className="post-card">
      <div className="post-header">
        <Link to={`/profile/${post.author?.id}`} className="post-author-link">
          <Avatar src={post.author?.profile?.avatarUrl} alt={post.author?.username} size="md" />
          <div className="post-author-info">
            <div className="post-author-name">
              {post.author?.profile?.displayName || post.author?.username}
            </div>
            <div className="post-author-handle">@{post.author?.username}</div>
          </div>
        </Link>
        <div className="post-meta">
          <span className="post-time">{formatDate(post.createdAt)}</span>
          {isOwner && onDelete && (
            <button
              className="post-menu-btn"
              onClick={() => onDelete(post.id)}
              title="Delete post"
              aria-label="Delete post"
            >
              <TrashIcon />
            </button>
          )}
        </div>
      </div>

      {post.content && (
        <p className="post-content">{post.content}</p>
      )}

      {post.imageUrl && (
        <img src={post.imageUrl} alt="Post" className="post-image" />
      )}

      <div className="post-footer">
        <LikeButton
          postId={post.id}
          isLiked={post.isLiked}
          likeCount={post.likeCount}
          onToggle={onToggleLike}
        />
        <button
          className="post-action-btn"
          onClick={() => setShowComments(v => !v)}
        >
          <CommentIcon />
          {commentCount} {commentCount === 1 ? 'comment' : 'comments'}
        </button>
      </div>

      {showComments && (
        <div className="post-comments">
          <CommentList
            postId={post.id}
            refreshTrigger={refreshTrigger}
            onCommentDeleted={handleCommentDeleted}
          />
          <CommentForm
            postId={post.id}
            onCommentAdded={handleCommentAdded}
          />
        </div>
      )}
    </article>
  );
};

export default PostCard;