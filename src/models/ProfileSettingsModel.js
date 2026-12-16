import { MEDIA } from './MediaModel';

export const USER_PROFILE = {
  name: 'John Doe',
  headline: 'John Doe | Designer',
  bio: "UI designer | Product designer | Product Manager\nAvailable for new projects, let's chat",
  email: 'Johndesign@gmail.com',
  username: 'johndoe.design',
  phone: '+1 (555) 014-8821',
  location: 'San Francisco, US',
  avatar: MEDIA.johnAvatar,
  stats: {
    following: '364',
    followers: '20.5k',
    posts: '189',
    shorts: '45',
  },
  gallery: [
    MEDIA.thumbs.mosaic,
    MEDIA.feed.neonSwirl,
    MEDIA.thumbs.ocean,
    MEDIA.feed.purpleNebula,
    MEDIA.thumbs.alpine,
    MEDIA.thumbs.blueStreet,
  ],
};

export const SETTINGS_GROUPS = [
  {
    id: 'account',
    title: 'Account Settings',
    items: [
      { id: 'personal-info', label: 'Personal Information', icon: 'user' },
      { id: 'password-security', label: 'Password & Security', icon: 'key' },
      { id: 'notifications-pref', label: 'Notification Preferences', icon: 'bell' },
    ],
  },
  {
    id: 'community',
    title: 'Community Settings',
    items: [
      { id: 'friends-social', label: 'Friends & Social', icon: 'users' },
      { id: 'following-list', label: 'Following List', icon: 'user-plus' },
    ],
  },
  {
    id: 'other',
    title: 'Other',
    items: [
      { id: 'faq', label: 'FAQ', icon: 'help-circle' },
      { id: 'help', label: 'Help', icon: 'life-buoy' },
    ],
  },
  {
    id: 'support',
    title: 'More info & Support',
    items: [
      { id: 'about', label: 'About', icon: 'info' },
      { id: 'verified', label: 'Verified', icon: 'badge-check' },
      { id: 'tools', label: 'Tools', icon: 'settings' },
      { id: 'language', label: 'Language', icon: 'languages' },
      { id: 'accessibility', label: 'Accessibility', icon: 'accessibility' },
    ],
  },
];

export const LANGUAGES_LIST = [
  { id: 'en-us', primary: 'English (United States)', secondary: 'English (US)' },
  { id: 'en-uk', primary: 'English (United Kingdom)', secondary: 'English (UK)' },
  { id: 'es', primary: 'Español', secondary: 'Spanish' },
  { id: 'fr', primary: 'Français', secondary: 'French' },
  { id: 'de', primary: 'Deutsch', secondary: 'German' },
  { id: 'pt-br', primary: 'Português (Brasil)', secondary: 'Portuguese (Brazil)' },
  { id: 'id', primary: 'Bahasa Indonesia', secondary: 'Indonesian' },
  { id: 'it', primary: 'Italiano', secondary: 'Italian' },
];

export const FOLLOWING_ACCOUNTS = [
  { id: 'f1', name: 'Rizwana', handle: '@rizwana', bio: 'Ecological storyteller & visual creator', avatar: MEDIA.rizwanaAvatar, following: true },
  { id: 'f2', name: 'David Chen', handle: '@davidchen', bio: 'Alpine filmmaker & travel photographer', avatar: MEDIA.avatars[2], following: true },
];
