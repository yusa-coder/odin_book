import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import './Navbar.css';

const HomeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const UsersIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const MsgIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <NavLink to="/feed" className="navbar-brand">
        Odin<span>book</span>
      </NavLink>

      <div className="navbar-nav">
        <NavLink to="/feed" className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>
          <HomeIcon /> Feed
        </NavLink>
        <NavLink to="/users" className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>
          <UsersIcon /> People
        </NavLink>
        <NavLink to="/messages" className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}>
          <MsgIcon /> Messages
        </NavLink>
      </div>

      <div className="navbar-actions">
        <NavLink to={`/profile/${user?.id}`} className="navbar-user">
          <Avatar src={user?.profile?.avatarUrl} alt={user?.username} size="sm" />
          <span className="navbar-username">{user?.profile?.displayName || user?.username}</span>
        </NavLink>
        <Button variant="ghost" size="sm" onClick={handleLogout}>Logout</Button>
      </div>
    </nav>
  );
};

export default Navbar;