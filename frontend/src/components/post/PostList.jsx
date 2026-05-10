import PostCard from './PostCard';
import Spinner from '../ui/Spinner';
import Button from '../ui/Button';

const PostList = ({ posts, loading, error, hasMore, onLoadMore, onToggleLike, onDelete }) => {
  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-danger)' }}>
        {error}
      </div>
    );
  }

  if (!loading && posts.length === 0) {
    return (
      <div style={{
        textAlign: 'center', padding: '4rem 2rem',
        color: 'var(--color-text-muted)',
        background: 'var(--color-bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--color-border-subtle)',
      }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>✦</div>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', color: 'var(--color-text)', marginBottom: '0.5rem' }}>
          Nothing here yet
        </p>
        <p style={{ fontSize: 'var(--text-sm)' }}>Follow people or create your first post</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      {posts.map(post => (
        <PostCard
          key={post.id}
          post={post}
          onToggleLike={onToggleLike}
          onDelete={onDelete}
        />
      ))}

      {loading && (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
          <Spinner />
        </div>
      )}

      {!loading && hasMore && (
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 'var(--space-4)' }}>
          <Button variant="secondary" onClick={onLoadMore}>Load more</Button>
        </div>
      )}
    </div>
  );
};

export default PostList;