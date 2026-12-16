import { MEDIA } from './MediaModel';

export const FEATURED_COMMUNITIES = [
  {
    id: 'comm-health',
    name: 'Health Care',
    country: 'INDIA',
    badgeBg: 'bg-rose-100 dark:bg-rose-500/20',
    badgeColor: 'text-rose-500',
    image: MEDIA.thumbs.studio,
    description:
      'The healthcare industry focuses on improving and maintaining people’s health through medical services, technology, pharmaceuticals, diagnostics, and patient care solutions. It includes hospitals, clinics, medical devices, telemedicine, health insurance, wellness platforms, and healthcare professionals working together.',
    members: [MEDIA.avatars[0], MEDIA.avatars[1], MEDIA.avatars[2]],
    extraCount: '18+',
    joined: false,
    bookmarked: false,
  },
  {
    id: 'comm-space',
    name: 'Deep Space',
    country: 'UK',
    badgeBg: 'bg-sky-100 dark:bg-sky-500/20',
    badgeColor: 'text-sky-500',
    image: MEDIA.feed.purpleNebula,
    description:
      'Deep space refers to the vast regions of the universe beyond Earth’s atmosphere and our solar system, where galaxies, stars, planets, black holes, and cosmic phenomena exist across unimaginable distances. It represents exploration, discovery, and advanced scientific research.',
    members: [MEDIA.avatars[3], MEDIA.avatars[4], MEDIA.avatars[5]],
    extraCount: '18+',
    joined: false,
    bookmarked: false,
  },
];

export const ALL_COMMUNITIES = [
  { id: 'c1', name: 'Entrepreneurship', country: 'INDIA', image: MEDIA.thumbs.studio, accent: 'bg-pink-100 text-pink-600' },
  { id: 'c2', name: 'Automobiles', country: 'USA', image: MEDIA.stories[3], accent: 'bg-cyan-100 text-cyan-600' },
  { id: 'c3', name: 'Health Care', country: 'INDIA', image: MEDIA.thumbs.pasta, accent: 'bg-rose-100 text-rose-600' },
  { id: 'c4', name: 'Careers', country: 'INDIA', image: MEDIA.feed.neonSwirl, accent: 'bg-violet-100 text-violet-600' },
  { id: 'c5', name: 'Gaming & Esports', country: 'USA', image: MEDIA.feed.purpleNebula, accent: 'bg-sky-100 text-sky-600' },
  { id: 'c6', name: 'Crypto Currency', country: 'AUS', image: MEDIA.thumbs.ocean, accent: 'bg-lime-100 text-lime-700' },
  { id: 'c7', name: 'Deep Space', country: 'UK', image: MEDIA.feed.purpleNebula, accent: 'bg-blue-100 text-blue-600' },
  { id: 'c8', name: 'Quantum Computing', country: 'INDIA', image: MEDIA.feed.neonSwirl, accent: 'bg-indigo-100 text-indigo-600' },
  { id: 'c9', name: 'Aerospace', country: 'CHINA', image: MEDIA.thumbs.alpine, accent: 'bg-purple-100 text-purple-600' },
  { id: 'c10', name: 'Manufacturing', country: 'INDIA', image: MEDIA.thumbs.mosaic, accent: 'bg-amber-100 text-amber-700' },
  { id: 'c11', name: 'Politics', country: 'INDIA', image: MEDIA.feed.blueStreet, accent: 'bg-emerald-100 text-emerald-700' },
  { id: 'c12', name: 'Agriculture', country: 'INDIA', image: MEDIA.stories[2], accent: 'bg-green-100 text-green-700' },
  { id: 'c13', name: 'Science', country: 'INDIA', image: MEDIA.thumbs.coast || MEDIA.feed.coast, accent: 'bg-violet-100 text-violet-600' },
  { id: 'c14', name: 'Travel & Tourism', country: 'JAPAN', image: MEDIA.feed.cottonCandy, accent: 'bg-pink-100 text-pink-600' },
  { id: 'c15', name: 'Technology', country: 'USA', image: MEDIA.stories[1], accent: 'bg-indigo-100 text-indigo-600' },
].map((item) => ({
  ...item,
  members: [MEDIA.avatars[0], MEDIA.avatars[1], MEDIA.avatars[2]],
  extraCount: '18+',
  joined: false,
  bookmarked: false,
}));
