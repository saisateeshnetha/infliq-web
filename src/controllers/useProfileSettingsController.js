import { useState, useCallback } from 'react';
import {
  USER_PROFILE,
  SETTINGS_GROUPS,
  LANGUAGES_LIST,
  FOLLOWING_ACCOUNTS,
} from '../models/ProfileSettingsModel';

export function useProfileSettingsController() {
  const [profileTab, setProfileTab] = useState('posts'); // 'posts' | 'shorts' | 'saved' | 'liked' | 'tagged'
  const [settingsSection, setSettingsSection] = useState('personal-info');
  const [mobileSettingsDetailOpen, setMobileSettingsDetailOpen] = useState(false);

  // Editable personal info
  const [personalForm, setPersonalForm] = useState({
    name: USER_PROFILE.name,
    username: USER_PROFILE.username,
    email: USER_PROFILE.email,
    phone: USER_PROFILE.phone,
    location: USER_PROFILE.location,
    bio: USER_PROFILE.bio,
  });
  const [savedNotice, setSavedNotice] = useState('');

  // Toggles across Security, Notification Prefs, Friends & Social, Accessibility
  const [toggles, setToggles] = useState({
    twoFactor: true,
    loginAlerts: true,
    pauseAllNotifs: false,
    pushLikesComments: true,
    pushMessagesCalls: true,
    pushFollowers: true,
    pushLiveVideo: true,
    pushRecommendations: false,
    emailNotifications: true,
    privateAccount: false,
    showActivityStatus: true,
    connectContacts: false,
    increaseContrast: false,
    reduceMotion: false,
    autoplayVideos: true,
    showCaptions: true,
    imageDescriptions: false,
  });

  const [selectedLanguage, setSelectedLanguage] = useState('en-us');
  const [followingList, setFollowingList] = useState(FOLLOWING_ACCOUNTS);

  const toggleSetting = useCallback((key) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const showSaved = useCallback((msg) => {
    setSavedNotice(msg);
    setTimeout(() => setSavedNotice(''), 2000);
  }, []);

  const toggleFollowAccount = useCallback((id) => {
    setFollowingList((prev) =>
      prev.map((a) => (a.id === id ? { ...a, following: !a.following } : a))
    );
  }, []);

  return {
    userProfile: USER_PROFILE,
    settingsGroups: SETTINGS_GROUPS,
    languages: LANGUAGES_LIST,
    profileTab,
    setProfileTab,
    settingsSection,
    setSettingsSection,
    mobileSettingsDetailOpen,
    setMobileSettingsDetailOpen,
    personalForm,
    setPersonalForm,
    savedNotice,
    showSaved,
    toggles,
    toggleSetting,
    selectedLanguage,
    setSelectedLanguage,
    followingList,
    toggleFollowAccount,
  };
}
