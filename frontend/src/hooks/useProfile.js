import { useState, useCallback } from 'react';
import { profileService } from '../services/profile.service';
import { useAuth } from '../context/AuthContext';

export const useProfile = () => {
  const { updateUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await profileService.getMe();
      setProfile(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateProfile = async (data) => {
    const updated = await profileService.update(data);
    setProfile(updated);
    updateUser({ profile: updated });
    return updated;
  };

  const uploadAvatar = async (file) => {
    const updated = await profileService.uploadAvatar(file);
    setProfile(updated);
    updateUser({ profile: updated });
    return updated;
  };

  return { profile, loading, error, fetchProfile, updateProfile, uploadAvatar };
};