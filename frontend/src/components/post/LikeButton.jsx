// components/post/LikeButton.jsx
import { useState } from 'react';
import './LikeButton.css';

const LikeButton = ({ postId, isLiked, likeCount, onToggle }) => {
  const [animating, setAnimating] = useState(false);

  const handleClick = () => {
    if (!isLiked) {
      setAnimating(true);
      setTimeout(() => setAnimating(false), 400);
    }
    onToggle(postId, isLiked);
  };

  return (
    <button
      className={`like-btn ${isLiked ? 'liked' : ''} ${animating ? 'animating' : ''}`}
      onClick={handleClick}
      aria-label={isLiked ? 'Unlike' : 'Like'}
    >
      <span className="like-icon">{isLiked ? '♥' : '♡'}</span>
      <span>{likeCount}</span>
    </button>
  );
};

export default LikeButton;