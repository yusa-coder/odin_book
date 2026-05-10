import { useEffect, useState, useCallback } from 'react';
import PageLayout from '../components/layout/PageLayout';
import UserCard from '../components/user/UserCard';
import Spinner from '../components/ui/Spinner';
import { useUsers } from '../hooks/useUsers';
import './UsersPage.css';

const UsersPage = () => {
  const { users, loading, error, fetchUsers, follow, unfollow } = useUsers();
  const [search, setSearch] = useState('');

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handleSearch = useCallback((e) => {
    const val = e.target.value;
    setSearch(val);
    const t = setTimeout(() => fetchUsers(val), 350);
    return () => clearTimeout(t);
  }, [fetchUsers]);

  return (
    <PageLayout>
      <div className="users-header">
        <h1 className="users-title">People</h1>
        <div className="users-search-wrap">
          <span className="users-search-icon">⌕</span>
          <input className="users-search" placeholder="Search people…"
            value={search} onChange={handleSearch} aria-label="Search users" />
        </div>
      </div>

      {error && <p style={{ color: '#e06c75', fontSize: '0.85rem' }}>{error}</p>}
      {!loading && users.length > 0 && (
        <p className="users-count">{users.length} {users.length === 1 ? 'person' : 'people'} found</p>
      )}

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
          <Spinner size="lg" />
        </div>
      ) : users.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '4rem 2rem', color: '#5a5650',
          background: '#1a1916', borderRadius: '16px', border: '1px solid #252320'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>◎</div>
          <p style={{ fontFamily: 'Playfair Display, serif', color: '#f0ece3', fontSize: '1.125rem' }}>
            {search ? 'No people match your search' : 'No people to show'}
          </p>
        </div>
      ) : (
        <div className="users-grid">
          {users.map(u => (
            <UserCard key={u.id} user={u} onFollow={follow} onUnfollow={unfollow} />
          ))}
        </div>
      )}
    </PageLayout>
  );
};

export default UsersPage;