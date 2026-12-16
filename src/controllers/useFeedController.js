import { useState, useCallback } from 'react';
import {
  STORIES_DATA,
  INITIAL_POSTS,
  INITIAL_REQUESTS,
  INITIAL_POPULAR_PROFILES,
  BUZZ_GRID_ITEMS,
} from '../models/FeedModel';

export function useFeedController() {
  const [stories] = useState(STORIES_DATA);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [popularProfiles, setPopularProfiles] = useState(INITIAL_POPULAR_PROFILES);
  const [buzzItems] = useState(BUZZ_GRID_ITEMS);
  const [mobileFeedMode, setMobileFeedMode] = useState('cards'); // 'cards' | 'carousel'

  const [activePostModal, setActivePostModal] = useState(null);
  const [activeStoryIndex, setActiveStoryIndex] = useState(null);
  const [commentInput, setCommentInput] = useState('');

  const toggleLikePost = useCallback((postId) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  }, []);

  const addComment = useCallback(
    (postId) => {
      const text = commentInput.trim();
      if (!text) return;
      const newComment = {
        id: `c-${Date.now()}`,
        author: 'John Doe',
        avatar: stories[0]?.avatar,
        time: 'Just now',
        text,
        likes: 0,
        replies: 0,
      };
      setPosts((prev) =>
        prev.map((p) =>
          p.id === postId
            ? { ...p, commentsCount: p.commentsCount + 1, comments: [newComment, ...p.comments] }
            : p
        )
      );
      setActivePostModal((prev) =>
        prev && prev.id === postId
          ? { ...prev, commentsCount: prev.commentsCount + 1, comments: [newComment, ...prev.comments] }
          : prev
      );
      setCommentInput('');
    },
    [commentInput, stories]
  );

  const acceptRequest = useCallback((reqId) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === reqId ? { ...r, status: 'accepted' } : r))
    );
  }, []);

  const declineRequest = useCallback((reqId) => {
    setRequests((prev) => prev.filter((r) => r.id !== reqId));
  }, []);

  const toggleFollowProfile = useCallback((profileId) => {
    setPopularProfiles((prev) =>
      prev.map((prof) =>
        prof.id === profileId ? { ...prof, following: !prof.following } : prof
      )
    );
  }, []);

  return {
    stories,
    posts,
    requests,
    popularProfiles,
    buzzItems,
    mobileFeedMode,
    setMobileFeedMode,
    activePostModal,
    setActivePostModal,
    activeStoryIndex,
    setActiveStoryIndex,
    commentInput,
    setCommentInput,
    toggleLikePost,
    addComment,
    acceptRequest,
    declineRequest,
    toggleFollowProfile,
  };
}
