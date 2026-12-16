import { useState } from 'react';
import {
  Heart,
  MessageCircle,
  Repeat2,
  Share2,
  MoreVertical,
  Plus,
  ChevronRight,
  LayoutGrid,
  Smartphone,
} from 'lucide-react';
import { USER_PROFILE } from '../../models/ProfileSettingsModel';
import { VerifiedBadge } from '../components/VerifiedBadge';

function formatCount(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)} K`;
  return String(n);
}

export function FeedView({
  stories,
  posts,
  mobileFeedMode,
  onChangeMobileFeedMode,
  onOpenStory,
  onOpenPostModal,
  onToggleLike,
  onOpenCreateStory,
}) {
  const [carouselIdx, setCarouselIdx] = useState(0);

  return (
    <div className="mx-auto w-full max-w-[760px] px-3 py-4 sm:px-6">
      {/* Mobile Feed Mode Switcher (Card Feed vs Carousel Option 2) */}
      <div className="mb-3 flex md:hidden items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Feed layout
        </span>
        <div className="inline-flex rounded-full border border-black/10 bg-white p-0.5 dark:border-white/10 dark:bg-[#111827]">
          <button
            type="button"
            onClick={() => onChangeMobileFeedMode('cards')}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
              mobileFeedMode === 'cards'
                ? 'bg-[#5f03ff] text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <LayoutGrid className="h-3 w-3" /> Cards
          </button>
          <button
            type="button"
            onClick={() => onChangeMobileFeedMode('carousel')}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
              mobileFeedMode === 'carousel'
                ? 'bg-[#5f03ff] text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Smartphone className="h-3 w-3" /> Full-bleed
          </button>
        </div>
      </div>

      {/* Stories Strip */}
      <section className="relative mb-5">
        <div className="no-scrollbar flex items-center gap-3 overflow-x-auto pb-1">
          {/* Add Yours Story Tile */}
          <button
            type="button"
            onClick={onOpenCreateStory}
            className="flex h-[128px] w-[96px] shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-black/10 bg-white p-2 shadow-xs transition hover:border-[#5f03ff] dark:border-white/10 dark:bg-[#111827] cursor-pointer"
          >
            <div className="relative">
              <img
                src={USER_PROFILE.avatar}
                alt={USER_PROFILE.name}
                className="h-12 w-12 rounded-full object-cover"
              />
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 inline-flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#5f03ff] text-white dark:border-[#111827]">
                <Plus className="h-3 w-3" />
              </span>
            </div>
            <span className="text-[11px] font-medium text-black dark:text-slate-200">
              Add yours
            </span>
          </button>

          {stories.map((story, idx) => (
            <button
              key={story.id}
              type="button"
              onClick={() => onOpenStory(idx)}
              className="group relative h-[128px] w-[96px] shrink-0 overflow-hidden rounded-2xl p-[2px] cursor-pointer"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, #5f03ff 0%, #3b82f6 50%, #a3e635 100%)',
              }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[14px]">
                <img
                  src={story.image}
                  alt={story.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <img
                  src={story.avatar}
                  alt=""
                  className="absolute top-2 left-2 h-8 w-8 rounded-full border-2 border-white object-cover"
                />
              </div>
            </button>
          ))}
        </div>
        <div className="pointer-events-none absolute top-1/2 right-0 hidden md:flex -translate-y-1/2 h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/95 shadow dark:border-white/15 dark:bg-[#1e293b]">
          <ChevronRight className="h-4 w-4 text-slate-700 dark:text-slate-200" />
        </div>
      </section>

      {/* Mobile Full-Bleed Option 2 Variant */}
      {mobileFeedMode === 'carousel' && (
        <div className="mb-6 block md:hidden overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm dark:border-white/10 dark:bg-[#111827]">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2.5">
              <img
                src={posts[0].avatar}
                alt={posts[0].author}
                className="h-9 w-9 rounded-full object-cover"
              />
              <span className="text-sm font-semibold text-black dark:text-white">
                {posts[0].author}
              </span>
              {posts[0].verified && <VerifiedBadge />}
            </div>
            <button
              type="button"
              className="rounded-full bg-[#5f03ff] px-3.5 py-1 text-xs font-semibold text-white cursor-pointer"
            >
              + Follow
            </button>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src={posts[0].images[carouselIdx % posts[0].images.length]}
              alt=""
              onClick={() =>
                setCarouselIdx((c) => (c + 1) % posts[0].images.length)
              }
              className="h-full w-full object-cover cursor-pointer"
            />
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {posts[0].images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCarouselIdx(i)}
                  className={`h-1.5 rounded-full transition cursor-pointer ${
                    i === carouselIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-around py-3 text-slate-700 dark:text-slate-200">
            <button type="button" onClick={() => onToggleLike(posts[0].id)} className="cursor-pointer">
              <Heart className={`h-5 w-5 ${posts[0].liked ? 'fill-[#ff0379] text-[#ff0379]' : ''}`} />
            </button>
            <button type="button" onClick={() => onOpenPostModal(posts[0])} className="cursor-pointer">
              <MessageCircle className="h-5 w-5" />
            </button>
            <Repeat2 className="h-5 w-5" />
            <Share2 className="h-5 w-5" />
          </div>
        </div>
      )}

      {/* Feed Post Cards */}
      <div className={`space-y-6 ${mobileFeedMode === 'carousel' ? 'hidden md:block' : ''}`}>
        {posts.map((post) => (
          <article
            key={post.id}
            className="overflow-hidden rounded-[25px] border border-black/5 bg-white p-4 sm:p-5 shadow-xs dark:border-white/10 dark:bg-[#111827]"
          >
            {/* Author Row */}
            <div className="mb-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={post.avatar}
                  alt={post.author}
                  className="h-11 w-11 rounded-full object-cover"
                />
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-black dark:text-white">
                    {post.author}
                  </span>
                  {post.verified && <VerifiedBadge />}
                </div>
              </div>
              <button
                type="button"
                aria-label="Post options"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#1e293b] dark:text-slate-300 cursor-pointer"
              >
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>

            {/* 5-Photo or 4-Photo Masonry Grid */}
            <div
              onClick={() => onOpenPostModal(post)}
              className="mb-4 grid grid-cols-12 gap-1.5 overflow-hidden rounded-[20px] cursor-pointer"
            >
              <div className="col-span-5 h-[220px] sm:h-[320px] overflow-hidden rounded-xl">
                <img
                  src={post.images[0]}
                  alt=""
                  className="h-full w-full object-cover transition duration-300 hover:scale-105"
                />
              </div>
              <div className="col-span-7 grid grid-cols-2 gap-1.5">
                {post.images.slice(1, 5).map((img, i) => (
                  <div
                    key={i}
                    className={`overflow-hidden rounded-xl ${
                      post.images.length <= 4 && i === 0
                        ? 'row-span-2 h-[220px] sm:h-[320px]'
                        : 'h-[107px] sm:h-[157px]'
                    }`}
                  >
                    <img
                      src={img}
                      alt=""
                      className="h-full w-full object-cover transition duration-300 hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Caption & Hashtags */}
            <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {post.caption}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-3">
              {post.hashtags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-medium text-[#5f03ff] dark:text-[#a78bfa]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Engagement Row */}
            <div className="mt-4 grid grid-cols-4 divide-x divide-black/10 border-t border-black/10 pt-3 dark:divide-white/10 dark:border-white/10">
              <button
                type="button"
                onClick={() => onToggleLike(post.id)}
                className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-700 hover:text-[#ff0379] dark:text-slate-200 cursor-pointer"
              >
                <Heart
                  className={`h-5 w-5 ${post.liked ? 'fill-[#ff0379] text-[#ff0379]' : ''}`}
                />
                <span>{formatCount(post.likes)}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenPostModal(post)}
                className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-700 hover:text-[#5f03ff] dark:text-slate-200 cursor-pointer"
              >
                <MessageCircle className="h-5 w-5" />
                <span>{post.commentsCount}</span>
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-700 hover:text-[#5f03ff] dark:text-slate-200 cursor-pointer"
              >
                <Repeat2 className="h-5 w-5" />
                <span>{post.reposts}</span>
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-700 hover:text-[#5f03ff] dark:text-slate-200 cursor-pointer"
              >
                <Share2 className="h-5 w-5" />
                <span>{post.shares}</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
