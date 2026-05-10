// components/user/UserCard.jsx
import { Link } from 'react-router-dom';
import Avatar from '../ui/Avatar';
import FollowButton from './FollowButton';
import './UserCard.css';

const UserCard = ({ user, onFollow, onUnfollow, style }) => {
  return (
    <div className="user-card" style={style}>
      <Link to={`/profile/${user.id}`} className="user-card-link">
        <Avatar src={user.profile?.avatarUrl} alt={user.username} size="lg" />
        <div className="user-card-info">
          <div className="user-card-name">{user.profile?.displayName || user.username}</div>
          <div className="user-card-handle">@{user.username}</div>
          {user.profile?.bio && (
            <div className="user-card-bio">{user.profile.bio}</div>
          )}
          <div className="user-card-stats">
            <span className="user-card-stat">
              <strong>{user.followerCount ?? 0}</strong> followers
            </span>
            <span className="user-card-stat">
              <strong>{user.postCount ?? 0}</strong> posts
            </span>
          </div>
        </div>
      </Link>
      <FollowButton
        userId={user.id}
        status={user.followStatus}
        onFollow={onFollow}
        onUnfollow={onUnfollow}
      />
    </div>
  );
};

export default UserCard;