import { useEffect } from 'react';
import PageLayout from '../components/layout/PageLayout';
import PostForm from '../components/post/PostForm';
import PostList from '../components/post/PostList';
import { usePosts } from '../hooks/usePosts';
import { useAuth } from '../context/AuthContext';
import './FeedPage.css';

const FeedPage = () => {
  const { user } = useAuth();
  const {
    posts, loading, error, hasMore,
    fetchFeed, createPost, deletePost, toggleLike, loadMore,
  } = usePosts();

  useEffect(() => { fetchFeed(1); }, [fetchFeed]);

  const handlePost = async (content, imageUrl) => {
    await createPost(content, imageUrl);
    await fetchFeed(1);
  };

  const handleDelete = async (id) => {
    await deletePost(id);
  };

  return (
    <PageLayout>
      <div className="feed-header">
        <h1 className="feed-title">Your Feed</h1>
        <p className="feed-sub">
          {user?.profile?.displayName
            ? `Welcome back, ${user.profile.displayName}`
            : "What's happening today?"}
        </p>
      </div>

      <PostForm onPost={handlePost} />

      <PostList
        posts={posts}
        loading={loading}
        error={error}
        hasMore={hasMore}
        onLoadMore={loadMore}
        onToggleLike={toggleLike}
        onDelete={handleDelete}
      />
    </PageLayout>
  );
};

export default FeedPage;