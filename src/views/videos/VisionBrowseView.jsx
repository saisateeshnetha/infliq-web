import { Check, MoreVertical } from 'lucide-react';

export function VisionBrowseView({ videos }) {
  return (
    <div className="space-y-6">
      {/* Category Chips */}
      <div className="no-scrollbar flex items-center gap-2.5 overflow-x-auto pb-1">
        {videos.visionCategories.map((cat) => {
          const active = videos.visionCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => videos.setVisionCategory(cat)}
              className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-4 text-xs font-medium transition cursor-pointer ${
                active
                  ? 'bg-[#f2eefd] font-semibold text-[#5f03ff] dark:bg-white dark:text-[#5f03ff]'
                  : 'bg-[#efefef] text-black hover:bg-slate-200 dark:bg-[#1e293b] dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {active && <Check className="h-3.5 w-3.5" />}
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      <div>
        <h2 className="text-xl font-bold text-black dark:text-white">Recommended for you</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Fresh videos from creators you’ll love
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.filteredVisionVideos.map((v) => (
          <article
            key={v.id}
            onClick={() => videos.setWatchingVideo(v)}
            className="group cursor-pointer"
          >
            <div className="relative aspect-video overflow-hidden rounded-[15px] bg-slate-200 dark:bg-[#111827]">
              <img
                src={v.thumbnail}
                alt={v.title}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <span className="absolute right-2.5 bottom-2.5 rounded-md bg-black/80 px-2 py-0.5 text-[11px] font-semibold text-white">
                {v.duration}
              </span>
            </div>

            <div className="mt-3 flex items-start justify-between gap-2.5">
              <div className="flex items-start gap-2.5">
                <img
                  src={v.avatar}
                  alt={v.creator}
                  className="mt-0.5 h-8 w-8 shrink-0 rounded-full object-cover"
                />
                <div>
                  <h3 className="line-clamp-2 text-sm font-bold leading-snug text-black group-hover:text-[#5f03ff] dark:text-white dark:group-hover:text-[#a78bfa]">
                    {v.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {v.creator}
                  </p>
                  <p className="text-xs text-slate-400">
                    {v.views} · {v.age}
                  </p>
                </div>
              </div>
              <MoreVertical className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
