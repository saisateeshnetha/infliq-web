import {
  Heart,
  MessageCircle,
  Repeat2,
  Share2,
  MoreHorizontal,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { VerifiedBadge } from '../components/VerifiedBadge';

export function ShortsView({ videos }) {
  const s = videos.currentShort;
  const isFollowing = !!videos.followedCreators[s.creator];

  return (
    <div className="mx-auto flex max-w-[660px] flex-col sm:flex-row items-center justify-center gap-6 py-2">
      {/* 9:16 Vertical Reel Player */}
      <div className="relative h-[68vh] min-h-[480px] max-h-[760px] w-full max-w-[390px] overflow-hidden rounded-[26px] bg-black shadow-2xl">
        <img src={s.image} alt={s.caption} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

        {/* Mobile overlay engagement controls */}
        <div className="absolute right-3 bottom-20 flex sm:hidden flex-col items-center gap-4 text-white">
          <button
            type="button"
            onClick={() => videos.toggleLikeShort(s.id)}
            className="flex flex-col items-center gap-1 cursor-pointer"
          >
            <Heart className={`h-6 w-6 ${s.liked ? 'fill-[#ff0379] text-[#ff0379]' : ''}`} />
            <span className="text-[11px] font-semibold">
              {s.likes >= 1000 ? `${(s.likes / 1000).toFixed(1)} K` : s.likes}
            </span>
          </button>
          <div className="flex flex-col items-center gap-1">
            <MessageCircle className="h-6 w-6" />
            <span className="text-[11px] font-semibold">{s.comments}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Repeat2 className="h-6 w-6" />
            <span className="text-[11px] font-semibold">{s.reposts}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Share2 className="h-6 w-6" />
            <span className="text-[11px] font-semibold">{s.shares}</span>
          </div>
        </div>

        {/* Bottom Creator Info */}
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <div className="flex items-center gap-2.5">
            <img
              src={s.avatar}
              alt={s.creator}
              className="h-9 w-9 rounded-full border border-white object-cover"
            />
            <span className="text-sm font-semibold">{s.creator}</span>
            {s.verified && <VerifiedBadge />}
            <button
              type="button"
              onClick={() => videos.toggleFollowCreator(s.creator)}
              className={`ml-1 rounded-full px-3 py-1 text-xs font-semibold cursor-pointer ${
                isFollowing ? 'bg-white/20 text-white' : 'bg-[#5f03ff] text-white'
              }`}
            >
              {isFollowing ? 'Following' : '+ Follow'}
            </button>
          </div>
          <p className="mt-2 text-xs text-white/90">
            {s.caption} <span className="font-semibold">{s.hashtag}</span>
          </p>
        </div>
      </div>

      {/* Desktop Right-side Engagement & Reel Switcher */}
      <div className="hidden sm:flex flex-col items-center justify-between gap-6 py-4">
        <div className="flex flex-col items-center gap-2">
          <img src={s.avatar} alt={s.creator} className="h-12 w-12 rounded-full object-cover" />
          <div className="flex items-center gap-1">
            <span className="text-xs font-bold text-black dark:text-white">{s.creator}</span>
            {s.verified && <VerifiedBadge className="h-3.5 w-3.5" />}
          </div>
          <button
            type="button"
            onClick={() => videos.toggleFollowCreator(s.creator)}
            className={`rounded-full px-3.5 py-1 text-xs font-semibold cursor-pointer ${
              isFollowing
                ? 'border border-black/15 bg-slate-100 text-black dark:border-white/15 dark:bg-[#1e293b] dark:text-white'
                : 'bg-[#5f03ff] text-white hover:bg-[#4900cc]'
            }`}
          >
            {isFollowing ? 'Following' : '+ Follow'}
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex flex-col items-center gap-4 text-slate-800 dark:text-slate-100">
            <button
              type="button"
              onClick={() => videos.toggleLikeShort(s.id)}
              className="flex flex-col items-center gap-1 cursor-pointer"
            >
              <Heart className={`h-6 w-6 ${s.liked ? 'fill-[#ff0379] text-[#ff0379]' : ''}`} />
              <span className="text-xs font-semibold">
                {s.likes >= 1000 ? `${(s.likes / 1000).toFixed(1)} K` : s.likes}
              </span>
            </button>

            <div className="flex flex-col items-center gap-1">
              <MessageCircle className="h-6 w-6" />
              <span className="text-xs font-semibold">{s.comments}</span>
            </div>

            <div className="flex flex-col items-center gap-1">
              <Repeat2 className="h-6 w-6" />
              <span className="text-xs font-semibold">{s.reposts}</span>
            </div>

            <div className="flex flex-col items-center gap-1">
              <Share2 className="h-6 w-6" />
              <span className="text-xs font-semibold">{s.shares}</span>
            </div>

            <MoreHorizontal className="h-5 w-5 text-slate-400" />
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={videos.prevShort}
              aria-label="Previous short"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white shadow-xs hover:border-[#5f03ff] dark:border-white/15 dark:bg-[#1e293b] cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={videos.nextShort}
              aria-label="Next short"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 bg-white shadow-xs hover:border-[#5f03ff] dark:border-white/15 dark:bg-[#1e293b] cursor-pointer"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
