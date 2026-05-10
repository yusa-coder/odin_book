import { useState, useCallback } from 'react';
import { postService } from '../services/post.service';

export const usePosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchFeed = useCallback(async (pageNum = 1) => {
    setLoading(true);
    setError(null);
    try {
      const data = await postService.getFeed(pageNum);
      if (pageNum === 1) {
        setPosts(data.posts);
      } else {
        setPosts(prev => [...prev, ...data.posts]);
      }
      setPage(pageNum);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createPost = async (content, imageUrl = null) => {
    const body = { content: content || '' };
    if (imageUrl) body.imageUrl = imageUrl;
    const post = await postService.createPost(body);
    setPosts(prev => [post, ...prev]);
    return post;
  };

  const deletePost = async (id) => {
    await postService.deletePost(id);
    setPosts(prev => prev.filter(p => p.id !== id));
  };

  const toggleLike = async (id, isLiked) => {
    setPosts(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, isLiked: !isLiked, likeCount: isLiked ? p.likeCount - 1 : p.likeCount + 1 }
          : p
      )
    );
    try {
      if (isLiked) await postService.unlikePost(id);
      else await postService.likePost(id);
    } catch {
      setPosts(prev =>
        prev.map(p =>
          p.id === id
            ? { ...p, isLiked, likeCount: isLiked ? p.likeCount + 1 : p.likeCount - 1 }
            : p
        )
      );
    }
  };

  const loadMore = () => {
    if (page < totalPages) fetchFeed(page + 1);
  };

  return {
    posts,
    setPosts,
    loading,
    error,
    page,
    totalPages,
    hasMore: page < totalPages,
    fetchFeed,
    createPost,
    deletePost,
    toggleLike,
    loadMore,
  };
};