import { useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Repeat2,
  Share2,
  Send,
  MoreHorizontal,
  Reply,
} from 'lucide-react';
import { USER_PROFILE } from '../../models/ProfileSettingsModel';
import { VerifiedBadge } from '../components/VerifiedBadge';

export function PostDetailModal({
  post,
  commentInput,
  onChangeComment,
  onAddComment,
  onToggleLike,
  onClose,
}) {
  const [imageIndex, setImageIndex] = useState(0);
  if (!post) return null;

  const images = post.images || [];
  const nextImg = () => setImageIndex((i) => (i + 1) % images.length);
  const prevImg = () => setImageIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-0 md:p-6 backdrop-blur-xs">
      <div className="relative flex h-full w-full max-w-[1360px] flex-col md:flex-row overflow-hidden bg-[#f7f7fa] md:rounded-3xl dark:bg-[#0b0f1a]">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close post view"
          className="absolute top-4 left-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-md dark:bg-[#1e293b] dark:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Lightbox Stage */}
        <div className="relative flex flex-1 items-center justify-center bg-[#f4f4f6] p-6 md:p-12 dark:bg-[#080c15]">
          {images.length > 1 && (
            <button
              type="button"
              onClick={prevImg}
              aria-label="Previous image"
              className="absolute left-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black shadow dark:bg-[#1e293b] dark:text-white cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          <img
            src={images[imageIndex]}
            alt=""
            className="max-h-[45vh] md:max-h-[78vh] w-full max-w-[740px] rounded-2xl object-cover shadow-xl"
          />

          {images.length > 1 && (
            <button
              type="button"
              onClick={nextImg}
              aria-label="Next image"
              className="absolute right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black shadow dark:bg-[#1e293b] dark:text-white cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Right Comments Drawer */}
        <aside className="flex w-full md:w-[430px] shrink-0 flex-col border-l border-black/10 bg-white dark:border-white/10 dark:bg-[#0f172a]">
          <div className="border-b border-black/10 p-5 dark:border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={post.avatar} alt={post.author} className="h-10 w-10 rounded-full object-cover" />
                <span className="font-semibold text-black dark:text-white">{post.author}</span>
                {post.verified && <VerifiedBadge />}
              </div>
              <MoreHorizontal className="h-5 w-5 text-slate-400" />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {post.caption}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {post.hashtags.map((tag) => (
                <span key={tag} className="text-xs font-medium text-[#5f03ff] dark:text-[#a78bfa]">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between pt-2 text-slate-700 dark:text-slate-200">
              <button
                type="button"
                onClick={() => onToggleLike(post.id)}
                className="cursor-pointer"
              >
                <Heart className={`h-5 w-5 ${post.liked ? 'fill-[#ff0379] text-[#ff0379]' : ''}`} />
              </button>
              <MessageCircle className="h-5 w-5" />
              <Repeat2 className="h-5 w-5" />
              <Share2 className="h-5 w-5" />
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {post.comments.map((c) => (
              <div key={c.id} className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <img src={c.avatar} alt={c.author} className="h-9 w-9 shrink-0 rounded-full object-cover" />
                  <div>
                    <p className="text-xs font-semibold text-black dark:text-white">
                      {c.author}{' '}
                      <span className="font-normal text-slate-400">{c.time}</span>
                    </p>
                    <p className="mt-0.5 text-xs text-slate-700 dark:text-slate-300">{c.text}</p>
                    <p className="mt-1 text-[11px] text-slate-400">
                      {c.likes} Likes &nbsp;·&nbsp; {c.replies} Replies
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Reply className="h-4 w-4" />
                  <Heart className="h-4 w-4" />
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onAddComment(post.id);
            }}
            className="flex items-center gap-2.5 border-t border-black/10 p-4 dark:border-white/10"
          >
            <img src={USER_PROFILE.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
            <input
              type="text"
              value={commentInput}
              onChange={(e) => onChangeComment(e.target.value)}
              placeholder="Type Comment"
              className="flex-1 bg-transparent text-sm text-black outline-none placeholder:text-slate-400 dark:text-white"
            />
            <button
              type="submit"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#5f03ff] px-4 text-xs font-semibold text-white hover:bg-[#4900cc] cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Send</span>
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}
