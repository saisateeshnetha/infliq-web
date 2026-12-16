import { MEDIA } from './MediaModel';

export const NEW_POST_TYPES = [
  { id: 'post', label: 'Create a post', icon: 'image', color: 'text-[#5f03ff] bg-[#f2eefd] dark:bg-[#5f03ff]/20' },
  { id: 'short', label: 'Create a short', icon: 'video', color: 'text-[#7c3aed] bg-[#f2eefd] dark:bg-[#7c3aed]/20' },
  { id: 'story', label: 'Create a story', icon: 'play-circle', color: 'text-[#8b5cf6] bg-[#f2eefd] dark:bg-[#8b5cf6]/20' },
  { id: 'live', label: 'Go live', icon: 'send', color: 'text-[#5f03ff] bg-[#f2eefd] dark:bg-[#5f03ff]/20' },
  { id: 'hashtag', label: 'Create a #Hashtag', icon: 'hash', color: 'text-[#6d28d9] bg-[#f2eefd] dark:bg-[#6d28d9]/20' },
  { id: 'verified-voice', label: 'Verified voice', icon: 'shield-check', color: 'text-[#a855f7] bg-[#f2eefd] dark:bg-[#a855f7]/20' },
];

export const STUDIO_FILTERS = [
  { id: 'original', name: 'Original', css: 'none' },
  { id: 'aura', name: 'Aura', css: 'saturate(1.25) contrast(1.06)' },
  { id: 'nova', name: 'Nova', css: 'sepia(0.2) saturate(1.4) brightness(1.05)' },
  { id: 'velvet', name: 'Velvet', css: 'contrast(1.15) hue-rotate(-12deg)' },
  { id: 'prism', name: 'Prism', css: 'hue-rotate(25deg) saturate(1.3)' },
  { id: 'drift', name: 'Drift', css: 'brightness(1.08) contrast(0.95) saturate(0.85)' },
  { id: 'eclipse', name: 'Eclipse', css: 'grayscale(1) contrast(1.15)' },
  { id: 'bloom', name: 'Bloom', css: 'brightness(1.12) saturate(1.15)' },
  { id: 'flare', name: 'Flare', css: 'contrast(1.1) sepia(0.25) saturate(1.25)' },
];

export const STUDIO_MEDIA_GALLERY = [
  { id: 'm1', label: 'Ocean_01.jpg', src: MEDIA.thumbs.ocean },
  { id: 'm2', label: 'Nebula_02.jpg', src: MEDIA.feed.purpleNebula },
  { id: 'm3', label: 'Swirl_03.jpg', src: MEDIA.feed.neonSwirl },
  { id: 'm4', label: 'Waves_04.jpg', src: MEDIA.feed.mosaic },
  { id: 'm5', label: 'Alpine_05.jpg', src: MEDIA.thumbs.alpine },
  { id: 'm6', label: 'Coast_06.jpg', src: MEDIA.feed.coast },
];

export const AUDIO_TRACKS = [
  { id: 'a1', title: 'Echoes of Tomorrow', artist: 'Melody Maker', bpm: '120k', duration: '1:30', cover: MEDIA.thumbs.ocean },
  { id: 'a2', title: 'Whispers in the Wind', artist: 'Harmony Weaver', bpm: '120k', duration: '1:30', cover: MEDIA.feed.purpleNebula },
  { id: 'a3', title: 'Chasing Stars', artist: 'Sound Sculptor', bpm: '120k', duration: '1:30', cover: MEDIA.thumbs.alpine },
  { id: 'a4', title: 'Rhythms of the Night', artist: 'Pulse Studio', bpm: '124k', duration: '2:10', cover: MEDIA.feed.neonSwirl },
];

export const INITIAL_LIVE_MESSAGES = [
  { id: 'l1', user: 'Rahul_07', text: 'Anyone here from Hyderabad?' },
  { id: 'l2', user: 'PriyaDesigns', text: 'Just finished my project finally 😊' },
  { id: 'l3', user: 'TechGuru99', text: 'Bro the update is live now, check it!' },
  { id: 'l4', user: 'Sneha_Art', text: 'Wow this looks amazing 🔥' },
  { id: 'l5', user: 'ArjunK', text: 'Can someone share the link again?' },
  { id: 'l6', user: 'Megha_23', text: 'Good evening everyone!' },
  { id: 'l7', user: 'Vikram_OP', text: 'Audio and stream look super crisp!' },
  { id: 'l8', user: 'AnjaliWrites', text: 'This discussion is actually helpful 👍' },
  { id: 'l9', user: 'KarthikUI', text: 'Waiting for the demo to start.' },
  { id: 'l10', user: 'NishaSpark', text: 'First time joining this live!' },
];
