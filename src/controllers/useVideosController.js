import { useState, useMemo, useCallback } from 'react';
import { SHORTS_DATA, VISION_CATEGORIES, VISION_VIDEOS } from '../models/VideosModel';

export function useVideosController() {
  const [mode, setMode] = useState('shorts'); // 'shorts' | 'vision'
  const [shorts, setShorts] = useState(SHORTS_DATA);
  const [shortIndex, setShortIndex] = useState(0);
  const [followedCreators, setFollowedCreators] = useState({});

  const [visionCategory, setVisionCategory] = useState('All');
  const [watchingVideo, setWatchingVideo] = useState(null);
  const [autoplay, setAutoplay] = useState(true);
  const [savedVideos, setSavedVideos] = useState({});
  const [subscribedCreators, setSubscribedCreators] = useState({});

  const filteredVisionVideos = useMemo(() => {
    if (visionCategory === 'All' || visionCategory === 'For you') return VISION_VIDEOS;
    const matched = VISION_VIDEOS.filter(
      (v) => v.category.toLowerCase() === visionCategory.toLowerCase()
    );
    return matched.length ? matched : VISION_VIDEOS;
  }, [visionCategory]);

  const currentShort = shorts[shortIndex] || shorts[0];

  const nextShort = useCallback(() => {
    setShortIndex((prev) => (prev + 1) % shorts.length);
  }, [shorts.length]);

  const prevShort = useCallback(() => {
    setShortIndex((prev) => (prev - 1 + shorts.length) % shorts.length);
  }, [shorts.length]);

  const toggleLikeShort = useCallback((id) => {
    setShorts((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, liked: !s.liked, likes: s.liked ? s.likes - 1 : s.likes + 1 }
          : s
      )
    );
  }, []);

  return {
    mode,
    setMode,
    currentShort,
    shortIndex,
    totalShorts: shorts.length,
    nextShort,
    prevShort,
    toggleLikeShort,
    followedCreators,
    toggleFollowCreator: (name) =>
      setFollowedCreators((p) => ({ ...p, [name]: !p[name] })),
    visionCategories: VISION_CATEGORIES,
    visionCategory,
    setVisionCategory,
    filteredVisionVideos,
    allVisionVideos: VISION_VIDEOS,
    watchingVideo,
    setWatchingVideo,
    autoplay,
    toggleAutoplay: () => setAutoplay((p) => !p),
    savedVideos,
    toggleSaveVideo: (id) =>
      setSavedVideos((p) => ({ ...p, [id]: !p[id] })),
    subscribedCreators,
    toggleSubscribe: (name) =>
      setSubscribedCreators((p) => ({ ...p, [name]: !p[name] })),
  };
}
