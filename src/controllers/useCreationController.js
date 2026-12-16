import { useState, useCallback } from 'react';
import {
  NEW_POST_TYPES,
  STUDIO_FILTERS,
  STUDIO_MEDIA_GALLERY,
  AUDIO_TRACKS,
  INITIAL_LIVE_MESSAGES,
} from '../models/CreationModel';

export function useCreationController() {
  const [postKind, setPostKind] = useState('short');
  const [step, setStep] = useState('dropzone'); // 'dropzone' | 'editor' | 'details'
  const [selectedMedia, setSelectedMedia] = useState(STUDIO_MEDIA_GALLERY[3]);
  const [activeFilter, setActiveFilter] = useState(STUDIO_FILTERS[0]);
  const [overlayText, setOverlayText] = useState('Sample Text');
  const [textAlign, setTextAlign] = useState('center');
  const [textColor, setTextColor] = useState('#FFFFFF');
  const [selectedAudio, setSelectedAudio] = useState(AUDIO_TRACKS[3]);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [caption, setCaption] = useState('');
  const [location, setLocation] = useState('');
  const [publishedBanner, setPublishedBanner] = useState(false);

  // Go Live state
  const [liveMessages, setLiveMessages] = useState(INITIAL_LIVE_MESSAGES);
  const [liveInput, setLiveInput] = useState('');
  const [isMuted, setIsMuted] = useState(false);

  const sendLiveMessage = useCallback(() => {
    const text = liveInput.trim();
    if (!text) return;
    setLiveMessages((prev) => [
      ...prev,
      { id: `l-${Date.now()}`, user: 'John_Doe', text },
    ]);
    setLiveInput('');
  }, [liveInput]);

  const publishPost = useCallback(() => {
    setPublishedBanner(true);
    setTimeout(() => setPublishedBanner(false), 2000);
  }, []);

  return {
    postTypes: NEW_POST_TYPES,
    postKind,
    setPostKind,
    step,
    setStep,
    filters: STUDIO_FILTERS,
    gallery: STUDIO_MEDIA_GALLERY,
    tracks: AUDIO_TRACKS,
    selectedMedia,
    setSelectedMedia,
    activeFilter,
    setActiveFilter,
    overlayText,
    setOverlayText,
    textAlign,
    setTextAlign,
    textColor,
    setTextColor,
    selectedAudio,
    setSelectedAudio,
    brightness,
    setBrightness,
    contrast,
    setContrast,
    caption,
    setCaption,
    location,
    setLocation,
    publishedBanner,
    publishPost,
    liveMessages,
    liveInput,
    setLiveInput,
    sendLiveMessage,
    isMuted,
    toggleMute: () => setIsMuted((p) => !p),
  };
}
