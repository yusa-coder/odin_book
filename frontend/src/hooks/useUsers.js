// hooks/useUsers.js
import { useState, useCallback } from 'react';
import { userService } from '../services/user.service';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = useCallback(async (search = '') => {
    setLoading(true);
    setError(null);
    try {
      const data = await userService.getAll(search);
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const follow = async (userId) => {
    setUsers(prev =>
      prev.map(u => u.id === userId ? { ...u, followStatus: 'PENDING' } : u)
    );
    try {
      await userService.follow(userId);
    } catch {
      setUsers(prev =>
        prev.map(u => u.id === userId ? { ...u, followStatus: null } : u)
      );
    }
  };

  const unfollow = async (userId) => {
    setUsers(prev =>
      prev.map(u => u.id === userId ? { ...u, followStatus: null } : u)
    );
    try {
      await userService.unfollow(userId);
    } catch {
      setUsers(prev =>
        prev.map(u => u.id === userId ? { ...u, followStatus: 'ACCEPTED' } : u)
      );
    }
  };

  return { users, loading, error, fetchUsers, follow, unfollow };
};