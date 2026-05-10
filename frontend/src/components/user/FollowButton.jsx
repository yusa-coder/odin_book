import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import './FollowButton.css';

const FollowButton = ({ userId, status, onFollow, onUnfollow, size = 'md' }) => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [hover, setHover] = useState(false);

  if (!user || user.id === userId) return null;

  const sizeClass = size !== 'md' ? `follow-btn-${size}` : '';

  const handleClick = async () => {
    setLoading(true);
    try {
      if (!status) await onFollow(userId);
      else await onUnfollow(userId);
    } finally {
      setLoading(false);
    }
  };

  let label, variant;
  if (!status) {
    label = '+ Follow';
    variant = 'follow-btn-follow';
  } else if (status === 'PENDING') {
    label = hover ? 'Cancel' : 'Requested';
    variant = 'follow-btn-pending';
  } else {
    label = hover ? 'Unfollow' : 'Following ✓';
    variant = 'follow-btn-unfollow';
  }

  return (
    <button
      className={`follow-btn ${variant} ${sizeClass}`}
      onClick={handleClick}
      disabled={loading}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {loading ? '…' : label}
    </button>
  );
};

export default FollowButton;