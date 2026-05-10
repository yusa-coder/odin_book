// components/layout/Sidebar.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { userService } from '../../services/user.service';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../ui/Avatar';
import FollowButton from '../user/FollowButton';
import './Sidebar.css';

const Sidebar = () => {
  const { user } = useAuth();
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    userService.getAll()
      .then(users => {
        const notFollowing = users.filter(u => !u.followStatus).slice(0, 5);
        setSuggestions(notFollowing);
      })
      .catch(() => {});
  }, []);

  const handleFollow = async (userId) => {
    setSuggestions(prev =>
      prev.map(u => u.id === userId ? { ...u, followStatus: 'PENDING' } : u)
    );
    try {
      await userService.follow(userId);
    } catch (_) {
      setSuggestions(prev =>
        prev.map(u => u.id === userId ? { ...u, followStatus: null } : u)
      );
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-card">
        <div className="sidebar-title">Suggested People</div>
        {suggestions.length === 0 ? (
          <p className="sidebar-empty">No suggestions right now</p>
        ) : (
          suggestions.map(u => (
            <div key={u.id} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0', borderTop: '1px solid var(--color-border-subtle)' }}>
              <Link to={`/profile/${u.id}`} className="sidebar-user" style={{ flex: 1, borderTop: 'none', padding: 0 }}>
                <Avatar src={u.profile?.avatarUrl} alt={u.username} size="sm" />
                <div className="sidebar-user-info">
                  <div className="sidebar-user-name">{u.profile?.displayName || u.username}</div>
                  <div className="sidebar-user-handle">@{u.username}</div>
                </div>
              </Link>
              <FollowButton
                userId={u.id}
                status={u.followStatus}
                onFollow={() => handleFollow(u.id)}
                onUnfollow={() => {}}
                size="sm"
              />
            </div>
          ))
        )}
      </div>

      <div className="sidebar-card">
        <div className="sidebar-title">Your Stats</div>
        <Link to={`/profile/${user?.id}`} style={{ textDecoration: 'none' }}>
          <div className="sidebar-user" style={{ borderTop: 'none', padding: 0 }}>
            <Avatar src={user?.profile?.avatarUrl} alt={user?.username} size="md" />
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{user?.profile?.displayName || user?.username}</div>
              <div className="sidebar-user-handle">@{user?.username}</div>
            </div>
          </div>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;