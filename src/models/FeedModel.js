import { MEDIA } from './MediaModel';

export const STORIES_DATA = [
  { id: 's1', name: 'Zoya Idris', location: 'Hoboken, NJ, US', count: '2 New', time: '3h ago', image: MEDIA.stories[0], avatar: MEDIA.rizwanaAvatar, verified: true },
  { id: 's2', name: 'Marcus Chen', location: 'Brooklyn, NY, US', count: '3 New', time: '3h ago', image: MEDIA.stories[1], avatar: MEDIA.avatars[0], verified: false },
  { id: 's3', name: 'Elena Rostova', location: 'Seattle, WA, US', count: '5 New', time: '4h ago', image: MEDIA.stories[2], avatar: MEDIA.avatars[1], verified: true },
  { id: 's4', name: 'Aria Patel', location: 'Austin, TX, US', count: '4 New', time: '5h ago', image: MEDIA.stories[3], avatar: MEDIA.avatars[2], verified: false },
  { id: 's5', name: 'Noah Brooks', location: 'Chicago, IL, US', count: '3 New', time: '6h ago', image: MEDIA.stories[4], avatar: MEDIA.avatars[3], verified: false },
  { id: 's6', name: 'Chloe Taylor', location: 'San Diego, CA, US', count: '7 New', time: '7h ago', image: MEDIA.thumbs.alpine, avatar: MEDIA.avatars[4], verified: true },
];

export const INITIAL_POSTS = [
  {
    id: 'p1',
    author: 'Rizwana',
    verified: true,
    avatar: MEDIA.rizwanaAvatar,
    timeAgo: '2h ago',
    images: [
      MEDIA.feed.blueStreet,
      MEDIA.feed.neonSwirl,
      MEDIA.feed.purpleNebula,
      MEDIA.feed.cottonCandy,
      MEDIA.feed.coast,
    ],
    caption:
      'Great Nicobar Island is one of the most beautiful places I have ever seen. I will do everything I can to protect it from those who seek to destroy India’s incredible ecological wealth.',
    hashtags: ['#Landscape', '#Nature', '#Colors', '#Infliq'],
    likes: 2500,
    liked: false,
    commentsCount: 256,
    reposts: 32,
    shares: 44,
    comments: [
      { id: 'c1', author: 'Michael Chang', avatar: MEDIA.avatars[0], time: '2 h ago', text: 'I learned so much from this! Great work! 👍', likes: 45, replies: 3 },
      { id: 'c2', author: 'Emma Johnson', avatar: MEDIA.avatars[1], time: '5 h ago', text: 'This is a game-changer! Appreciate it! 🙏', likes: 39, replies: 5 },
      { id: 'c3', author: 'Liam Smith', avatar: MEDIA.avatars[2], time: '6 h ago', text: 'Incredible insights! Very helpful! 😊', likes: 28, replies: 1 },
      { id: 'c4', author: 'Jessica Patel', avatar: MEDIA.avatars[3], time: '3 h ago', text: 'Absolutely loved this! Keep it up! 🔥', likes: 27, replies: 2 },
      { id: 'c5', author: 'David Kim', avatar: MEDIA.avatars[4], time: '4 h ago', text: 'Such valuable information! Thanks a ton! 💡', likes: 50, replies: 4 },
    ],
  },
  {
    id: 'p2',
    author: 'Jeff Mark',
    verified: true,
    avatar: MEDIA.avatars[5],
    timeAgo: '4h ago',
    images: [
      MEDIA.thumbs.alpine,
      MEDIA.thumbs.studio,
      MEDIA.feed.purpleNebula,
      MEDIA.thumbs.ocean,
    ],
    caption:
      'Morning light across alpine valleys and quiet creative studios—taking time away from noisy feeds to capture slow visual stories.',
    hashtags: ['#Travel', '#Photography', '#Minimal', '#Infliq'],
    likes: 1840,
    liked: false,
    commentsCount: 128,
    reposts: 19,
    shares: 27,
    comments: [
      { id: 'c6', author: 'Maria Lopez', avatar: MEDIA.avatars[1], time: '1 h ago', text: 'The alpine tones look surreal! 🏔️', likes: 18, replies: 1 },
    ],
  },
];

export const INITIAL_REQUESTS = [
  { id: 'req1', name: 'Liam Johnson', avatar: MEDIA.avatars[0], action: 'wants to add you to friends', status: 'pending' },
  { id: 'req2', name: 'Sofia Lin', avatar: MEDIA.avatars[1], action: 'wants to add you to friends', status: 'pending' },
  { id: 'req3', name: 'Carlos Mendez', avatar: MEDIA.avatars[2], action: 'wants to add you to friends', status: 'pending' },
];

export const INITIAL_POPULAR_PROFILES = [
  { id: 'prof1', name: 'Mark Chira', location: 'Newark, NJ, US', avatar: MEDIA.avatars[0], following: false },
  { id: 'prof2', name: 'Ariana', location: 'Newark, NJ, US', avatar: MEDIA.avatars[1], following: false },
  { id: 'prof3', name: 'Remo Andir', location: 'Newark, NJ, US', avatar: MEDIA.avatars[2], following: false },
  { id: 'prof4', name: 'Jose Pablo', location: 'Newark, NJ, US', avatar: MEDIA.avatars[3], following: false },
];

export const BUZZ_GRID_ITEMS = [
  { id: 'b1', image: MEDIA.feed.blueStreet, title: 'Chefchaouen Steps', creator: 'Maria Lopez', span: 'row-span-2' },
  { id: 'b2', image: MEDIA.feed.neonSwirl, title: 'Iridescent Flow', creator: 'Rizwana', span: '' },
  { id: 'b3', image: MEDIA.feed.purpleNebula, title: 'Deep Nebula', creator: 'Jeff Mark', span: '' },
  { id: 'b4', image: MEDIA.feed.cottonCandy, title: 'Pastel Sky', creator: 'Ariana', span: '' },
  { id: 'b5', image: MEDIA.feed.coast, title: 'Pacific Tide', creator: 'David Chen', span: '' },
  { id: 'b6', image: MEDIA.thumbs.alpine, title: 'Dolomites Dawn', creator: 'David Chen', span: 'row-span-2' },
  { id: 'b7', image: MEDIA.thumbs.mosaic, title: 'Color Study', creator: 'James Brown', span: 'row-span-2' },
  { id: 'b8', image: MEDIA.thumbs.studio, title: 'Studio Desk', creator: 'Alice Smith', span: '' },
  { id: 'b9', image: MEDIA.thumbs.pasta, title: 'Sunday Kitchen', creator: 'Linda Green', span: '' },
  { id: 'b10', image: MEDIA.stories[0], title: 'Surf Shoreline', creator: 'Zoya Idris', span: '' },
  { id: 'b11', image: MEDIA.stories[2], title: 'Emerald Canopy', creator: 'Elena Rostova', span: '' },
];
