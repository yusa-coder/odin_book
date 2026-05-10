import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import PageLayout from '../components/layout/PageLayout';
import Avatar from '../components/ui/Avatar';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import { useProfile } from '../hooks/useProfile';
import { useAuth } from '../context/AuthContext';

const EditProfilePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { profile, loading, fetchProfile, updateProfile, uploadAvatar } = useProfile();
  const [form, setForm] = useState({ displayName: '', bio: '', location: '', website: '' });
  const [saving, setSaving] = useState(false);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef(null);

  useEffect(() => { fetchProfile(); }, [fetchProfile]);
  useEffect(() => {
    if (profile) setForm({ displayName: profile.displayName || '', bio: profile.bio || '', location: profile.location || '', website: profile.website || '' });
  }, [profile]);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true); setError(''); setSuccess(false);
    try {
      await updateProfile(form);
      setSuccess(true);
      setTimeout(() => navigate(`/profile/${user?.id}`), 1000);
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarLoading(true);
    try { await uploadAvatar(file); }
    catch (err) { setError(err.message); }
    finally { setAvatarLoading(false); }
  };

  if (loading) return (
    <PageLayout hideSidebar>
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}><Spinner size="lg" /></div>
    </PageLayout>
  );

  return (
    <PageLayout hideSidebar>
      <div style={{ maxWidth: '540px' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '4px', color: '#f0ece3' }}>Edit Profile</h1>
          <p style={{ fontSize: '0.85rem', color: '#9a9488' }}>Update your public information</p>
        </div>

        <div style={{ background: '#1a1916', border: '1px solid #252320', borderRadius: '16px', padding: '20px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <Avatar src={profile?.avatarUrl || user?.profile?.avatarUrl} alt="avatar" size="xl" />
            {avatarLoading && (
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.5)', borderRadius: '50%' }}>
                <Spinner size="sm" />
              </div>
            )}
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.85rem', marginBottom: '4px', color: '#f0ece3' }}>Profile photo</div>
            <p style={{ fontSize: '0.72rem', color: '#5a5650', marginBottom: '12px' }}>JPG, PNG or WebP · Max 5MB</p>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handleAvatarChange} style={{ display: 'none' }} />
            <Button variant="secondary" size="sm" onClick={() => fileRef.current?.click()} disabled={avatarLoading}>Change photo</Button>
          </div>
        </div>

        <form onSubmit={handleSave} style={{ background: '#1a1916', border: '1px solid #252320', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {error && <div style={{ background: 'rgba(224,108,117,0.15)', border: '1px solid rgba(224,108,117,0.3)', borderRadius: '6px', padding: '12px 16px', fontSize: '0.85rem', color: '#e06c75' }}>{error}</div>}
          {success && <div style={{ background: 'rgba(126,184,138,0.15)', border: '1px solid rgba(126,184,138,0.3)', borderRadius: '6px', padding: '12px 16px', fontSize: '0.85rem', color: '#7eb88a' }}>✓ Profile updated! Redirecting…</div>}

          <Input label="Display Name" placeholder="Your full name" value={form.displayName} onChange={set('displayName')} maxLength={60} />
          <Input label="Bio" placeholder="Tell people about yourself" value={form.bio} onChange={set('bio')} textarea maxLength={200} />
          <Input label="Location" placeholder="City, Country" value={form.location} onChange={set('location')} maxLength={60} />
          <Input label="Website" type="url" placeholder="https://yoursite.com" value={form.website} onChange={set('website')} />

          <div style={{ display: 'flex', gap: '12px', paddingTop: '8px' }}>
            <Button type="submit" loading={saving}>Save changes</Button>
            <Button type="button" variant="secondary" onClick={() => navigate(-1)}>Cancel</Button>
          </div>
        </form>
      </div>
    </PageLayout>
  );
};

export default EditProfilePage;