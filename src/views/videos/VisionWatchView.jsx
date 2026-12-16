import {
  ChevronLeft,
  Play,
  SkipForward,
  Volume2,
  Captions,
  Settings,
  Maximize2,
  ThumbsUp,
  Share2,
  Bookmark,
  MoreVertical,
} from 'lucide-react';

export function VisionWatchView({ videos }) {
  const v = videos.watchingVideo;
  if (!v) return null;

  const isSubscribed = !!videos.subscribedCreators[v.creator];
  const isSaved = !!videos.savedVideos[v.id];
  const upNext = videos.allVisionVideos.filter((item) => item.id !== v.id);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6">
      {/* Main Video Player & Meta */}
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => videos.setWatchingVideo(null)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#5f03ff] dark:text-slate-300 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" /> Back to Vision
        </button>

        {/* Player Surface */}
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-xl">
          <img src={v.thumbnail} alt={v.title} className="h-full w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4 text-white">
            <div className="mb-3 h-1 w-full rounded-full bg-white/30">
              <div className="h-full w-1/4 rounded-full bg-[#5f03ff]" />
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-4">
                <Play className="h-4 w-4 fill-white" />
                <SkipForward className="h-4 w-4" />
                <Volume2 className="h-4 w-4" />
                <span>03:24 / {v.duration}</span>
              </div>
              <div className="flex items-center gap-3.5">
                <Captions className="h-4 w-4" />
                <Settings className="h-4 w-4" />
                <Maximize2 className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>

        <h1 className="text-lg sm:text-xl font-bold text-black dark:text-white">{v.title}</h1>

        {/* Creator & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src={v.avatar} alt={v.creator} className="h-10 w-10 rounded-full object-cover" />
            <div>
              <p className="text-sm font-bold text-black dark:text-white">{v.creator}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{v.subscribers}</p>
            </div>
            <button
              type="button"
              onClick={() => videos.toggleSubscribe(v.creator)}
              className={`ml-2 rounded-full px-5 py-2 text-xs font-semibold transition cursor-pointer ${
                isSubscribed
                  ? 'bg-slate-200 text-black dark:bg-[#1e293b] dark:text-white'
                  : 'bg-[#5f03ff] text-white hover:bg-[#4900cc]'
              }`}
            >
              {isSubscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-slate-100 px-3.5 text-xs font-semibold dark:bg-[#1e293b] cursor-pointer"
            >
              <ThumbsUp className="h-4 w-4" /> {v.likes}
            </button>
            <button
              type="button"
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-slate-100 px-3.5 text-xs font-semibold dark:bg-[#1e293b] cursor-pointer"
            >
              <Share2 className="h-4 w-4" /> Share
            </button>
            <button
              type="button"
              onClick={() => videos.toggleSaveVideo(v.id)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold cursor-pointer ${
                isSaved
                  ? 'bg-[#f2eefd] text-[#5f03ff] dark:bg-[#5f03ff]/25 dark:text-[#a78bfa]'
                  : 'bg-slate-100 dark:bg-[#1e293b]'
              }`}
            >
              <Bookmark className="h-4 w-4" /> {isSaved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>

        {/* Description Card */}
        <div className="rounded-2xl bg-slate-100 p-4 text-xs dark:bg-[#111827]">
          <p className="font-bold text-black dark:text-white">
            {v.views} · {v.age}
          </p>
          <p className="mt-1 text-slate-700 dark:text-slate-300">{v.description}</p>
          <div className="mt-2 flex flex-wrap gap-2 text-[#5f03ff] dark:text-[#a78bfa]">
            {v.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>

        {/* Comments Preview */}
        <div className="space-y-3 pt-2">
          <h3 className="text-sm font-bold text-black dark:text-white">256 Comments</h3>
          <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-white px-4 py-2.5 dark:border-white/10 dark:bg-[#111827]">
            <input
              type="text"
              placeholder="Add a comment..."
              className="w-full bg-transparent text-xs outline-none"
            />
          </div>
        </div>
      </div>

      {/* Up Next Sidebar */}
      <aside className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-black dark:text-white">Up next</h3>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Autoplay</span>
            <button
              type="button"
              role="switch"
              aria-checked={videos.autoplay}
              onClick={videos.toggleAutoplay}
              className={`h-6 w-11 rounded-full p-0.5 transition cursor-pointer ${
                videos.autoplay ? 'bg-[#5f03ff]' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <span
                className={`block h-5 w-5 rounded-full bg-white transition ${
                  videos.autoplay ? 'translate-x-5' : ''
                }`}
              />
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {upNext.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => videos.setWatchingVideo(item)}
              className="flex w-full gap-3 rounded-xl p-1 text-left transition hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
            >
              <div className="relative h-20 w-36 shrink-0 overflow-hidden rounded-xl">
                <img src={item.thumbnail} alt={item.title} className="h-full w-full object-cover" />
                <span className="absolute right-1.5 bottom-1.5 rounded bg-black/80 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                  {item.duration}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-xs font-bold text-black dark:text-white">
                  {item.title}
                </p>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {item.creator}
                </p>
                <p className="text-[11px] text-slate-400">
                  {item.views} · {item.age}
                </p>
              </div>
              <MoreVertical className="h-4 w-4 shrink-0 text-slate-400" />
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}
