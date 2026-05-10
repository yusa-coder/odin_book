import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { postService } from '../../services/post.service';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../ui/Avatar';
import Spinner from '../ui/Spinner';
import { formatDate } from '../../utils/formatDate';
import './Comment.css';

const CommentList = ({ postId, onCommentDeleted, refreshTrigger }) => {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    postService.getComments(postId)
      .then(setComments)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [postId, refreshTrigger]);

  const handleDelete = async (commentId) => {
    setComments(prev => prev.filter(c => c.id !== commentId));
    try {
      await postService.deleteComment(postId, commentId);
      onCommentDeleted?.();
    } catch {
      postService.getComments(postId).then(setComments).catch(() => {});
    }
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '1rem' }}>
      <Spinner size="sm" />
    </div>
  );

  if (comments.length === 0) return (
    <p style={{ fontSize: '0.72rem', color: '#5a5650', textAlign: 'center', padding: '8px 0' }}>
      No comments yet — be the first!
    </p>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {comments.map(comment => (
        <div key={comment.id} className="comment">
          <Avatar src={comment.author?.profile?.avatarUrl} alt={comment.author?.username} size="sm" />
          <div className="comment-body">
            <div className="comment-bubble">
              <Link to={`/profile/${comment.author?.id}`} className="comment-author">
                {comment.author?.profile?.displayName || comment.author?.username}
              </Link>
              <p className="comment-text">{comment.content}</p>
            </div>
            <div className="comment-footer">
              <span className="comment-time">{formatDate(comment.createdAt)}</span>
              {user?.id === comment.author?.id && (
                <button className="comment-delete" onClick={() => handleDelete(comment.id)}>
                  Delete
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CommentList;