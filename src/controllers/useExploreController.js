import { useState, useMemo, useCallback } from 'react';
import {
  GLOBAL_PULSE_PINS,
  VERIFIED_MAP_PINS,
  TRENDING_HASHTAGS,
  SHARE_FRIENDS_LIST,
} from '../models/ExploreModel';

export function useExploreController() {
  const [activeTab, setActiveTab] = useState('global-pulse'); // 'verified' | 'global-pulse' | 'hashtags'
  const [hashtagFilter, setHashtagFilter] = useState('All');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedVerifiedPin, setSelectedVerifiedPin] = useState(null);
  const [selectedFriends, setSelectedFriends] = useState(['sf3', 'sf5', 'sf7']);
  const [shareNote, setShareNote] = useState('');
  const [shareSent, setShareSent] = useState(false);
  const [bookedEventId, setBookedEventId] = useState(null);

  const filteredHashtags = useMemo(() => {
    if (hashtagFilter === 'All') return TRENDING_HASHTAGS;
    return TRENDING_HASHTAGS.filter(
      (h) => h.tagGroup.toLowerCase() === hashtagFilter.toLowerCase()
    );
  }, [hashtagFilter]);

  const toggleShareFriend = useCallback((friendId) => {
    setSelectedFriends((prev) =>
      prev.includes(friendId)
        ? prev.filter((id) => id !== friendId)
        : [...prev, friendId]
    );
  }, []);

  const sendShare = useCallback(() => {
    setShareSent(true);
    setTimeout(() => {
      setShareSent(false);
      setSelectedVerifiedPin(null);
      setShareNote('');
    }, 1000);
  }, []);

  return {
    activeTab,
    setActiveTab,
    hashtagFilter,
    setHashtagFilter,
    globalPulsePins: GLOBAL_PULSE_PINS,
    verifiedPins: VERIFIED_MAP_PINS,
    filteredHashtags,
    allHashtags: TRENDING_HASHTAGS,
    shareFriends: SHARE_FRIENDS_LIST,
    selectedEvent,
    setSelectedEvent,
    selectedVerifiedPin,
    setSelectedVerifiedPin,
    selectedFriends,
    toggleShareFriend,
    shareNote,
    setShareNote,
    shareSent,
    sendShare,
    bookedEventId,
    setBookedEventId,
  };
}
