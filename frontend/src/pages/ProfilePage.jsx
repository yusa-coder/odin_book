import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import PageLayout from '../components/layout/PageLayout';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import PostCard from '../components/post/PostCard';
import FollowButton from '../components/user/FollowButton';
import Spinner from '../components/ui/Spinner';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services/user.service';
import { postService } from '../services/post.service';
import './ProfilePage.css';

const ProfilePage = () => {
  const { id } = useParams();
  const { user: me } = useAuth();
  const navigate = useNavigate();
  const isOwn = me?.id === id;

  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    userService.getById(id, me?.id)
      .then(data => { setProfile(data); setPosts(data.posts || []); })
      .catch(() => navigate('/404'))
      .finally(() => setLoading(false));
  }, [id, me?.id, navigate]);

  const handleFollow = async () => {
    try {
      await userService.follow(id);
      setProfile(p => ({ ...p, followStatus: 'PENDING', followerCount: p.followerCount + 1 }));
    } catch (_) {}
  };

  const handleUnfollow = async () => {
    try {
      await userService.unfollow(id);
      setProfile(p => ({ ...p, followStatus: null, followerCount: Math.max(0, p.followerCount - 1) }));
    } catch (_) {}
  };

  const handleDeletePost = async (postId) => {
    await postService.deletePost(postId);
    setPosts(prev => prev.filter(p => p.id !== postId));
  };

  const handleToggleLike = async (postId, isLiked) => {
    setPosts(prev => prev.map(p =>
      p.id === postId ? { ...p, isLiked: !isLiked, likeCount: isLiked ? p.likeCount - 1 : p.likeCount + 1 } : p
    ));
    try {
      if (isLiked) await postService.unlikePost(postId);
      else await postService.likePost(postId);
    } catch {
      setPosts(prev => prev.map(p =>
        p.id === postId ? { ...p, isLiked, likeCount: isLiked ? p.likeCount + 1 : p.likeCount - 1 } : p
      ));
    }
  };

  if (loading) return (
    <PageLayout>
      <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
        <Spinner size="lg" />
      </div>
    </PageLayout>
  );

  if (!profile) return null;

  return (
    <PageLayout>
      <div className="profile-header-card">
        <div className="profile-top">
          <Avatar src={profile.profile?.avatarUrl} alt={profile.username} size="2xl" />
          <div className="profile-info">
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
              <div>
                <div className="profile-display-name">{profile.profile?.displayName || profile.username}</div>
                <div className="profile-username">@{profile.username}</div>
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                {isOwn ? (
                  <Link to="/profile/edit"><Button variant="secondary" size="sm">Edit profile</Button></Link>
                ) : (
                  <FollowButton userId={id} status={profile.followStatus}
                    onFollow={handleFollow} onUnfollow={handleUnfollow} />
                )}
              </div>
            </div>
            {profile.profile?.bio && <p className="profile-bio">{profile.profile.bio}</p>}
            <div className="profile-meta">
              {profile.profile?.location && <span>◉ {profile.profile.location}</span>}
              {profile.profile?.website && (
                <a href={profile.profile.website} target="_blank" rel="noreferrer"
                  style={{ color: '#e8b86d' }}>
                  ⊹ {profile.profile.website.replace(/^https?:\/\//, '')}
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="profile-stats">
          <div className="profile-stat">
            <span className="profile-stat-value">{posts.length}</span>
            <span className="profile-stat-label">Posts</span>
          </div>
          <div className="profile-stat">
            <span className="profile-stat-value">{profile.followerCount ?? 0}</span>
            <span className="profile-stat-label">Followers</span>
          </div>
          <div className="profile-stat">
            <span className="profile-stat-value">{profile.followingCount ?? 0}</span>
            <span className="profile-stat-label">Following</span>
          </div>
        </div>
      </div>

      <div className="profile-posts-title">
        {isOwn ? 'Your posts' : `Posts by ${profile.profile?.displayName || profile.username}`}
      </div>

      {posts.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '4rem 2rem', color: '#5a5650',
          background: '#1a1916', borderRadius: '16px', border: '1px solid #252320'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>✦</div>
          <p style={{ fontFamily: 'Playfair Display, serif', color: '#f0ece3', fontSize: '1.125rem' }}>
            {isOwn ? 'Share your first thought' : 'Nothing posted yet'}
          </p>
          {isOwn && <Link to="/feed" style={{ color: '#e8b86d', fontSize: '0.85rem', marginTop: '12px', display: 'inline-block' }}>Go to feed →</Link>}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {posts.map(post => (
            <PostCard
              key={post.id}
              post={{ ...post, author: { id: profile.id, username: profile.username, profile: profile.profile } }}
              onToggleLike={handleToggleLike}
              onDelete={isOwn ? handleDeletePost : undefined}
            />
          ))}
        </div>
      )}
    </PageLayout>
  );
};

export default ProfilePage;