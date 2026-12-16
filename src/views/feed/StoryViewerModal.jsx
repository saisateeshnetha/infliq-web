import { X, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { VerifiedBadge } from '../components/VerifiedBadge';

export function StoryViewerModal({
  stories,
  activeIndex,
  onSelectIndex,
  onClose,
  onOpenCreateStory,
}) {
  if (activeIndex === null || activeIndex === undefined) return null;
  const current = stories[activeIndex] || stories[0];

  const prev = () => onSelectIndex((activeIndex - 1 + stories.length) % stories.length);
  const next = () => onSelectIndex((activeIndex + 1) % stories.length);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-0 md:p-6 backdrop-blur-xs">
      <div className="relative flex h-full w-full max-w-[1300px] flex-col md:flex-row overflow-hidden bg-[#f7f7fa] md:rounded-3xl dark:bg-[#0b0f1a]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close story viewer"
          className="absolute top-4 left-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-md dark:bg-[#1e293b] dark:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Story Player */}
        <div className="relative flex flex-1 items-center justify-center bg-[#f4f4f6] p-6 dark:bg-[#080c15]">
          <button
            type="button"
            onClick={prev}
            className="absolute left-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black shadow dark:bg-[#1e293b] dark:text-white cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="relative h-[62vh] md:h-[78vh] w-full max-w-[420px]">
            <div className="absolute -top-6 left-1/2 z-10 -translate-x-1/2">
              <div className="relative">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="h-14 w-14 rounded-full border-4 border-white object-cover shadow-md dark:border-[#080c15]"
                />
                {current.verified && (
                  <span className="absolute -right-0.5 -bottom-0.5">
                    <VerifiedBadge className="h-5 w-5" />
                  </span>
                )}
              </div>
            </div>
            <img
              src={current.image}
              alt={current.name}
              className="h-full w-full rounded-[28px] border-4 border-white object-cover shadow-2xl dark:border-[#1e293b]"
            />
          </div>

          <button
            type="button"
            onClick={next}
            className="absolute right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-black shadow dark:bg-[#1e293b] dark:text-white cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Right Stories Drawer */}
        <aside className="hidden md:flex w-[380px] shrink-0 flex-col border-l border-dashed border-black/15 bg-white p-7 dark:border-white/15 dark:bg-[#0f172a]">
          <h2 className="text-lg font-bold text-black dark:text-white">Stories</h2>

          <button
            type="button"
            onClick={onOpenCreateStory}
            className="mt-5 flex items-center gap-3.5 text-left cursor-pointer"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed border-[#5f03ff] text-[#5f03ff]">
              <Plus className="h-5 w-5" />
            </span>
            <span className="text-sm font-medium text-black dark:text-white">Add your story</span>
          </button>

          <div className="mt-6 space-y-4 overflow-y-auto">
            {stories.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelectIndex(idx)}
                className={`flex w-full items-center justify-between rounded-2xl p-2 text-left transition cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-[#f2eefd] dark:bg-[#5f03ff]/20'
                    : 'hover:bg-slate-50 dark:hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <img
                    src={s.avatar}
                    alt={s.name}
                    className="h-11 w-11 rounded-full border-2 border-[#5f03ff] object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold text-black dark:text-white">{s.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{s.location}</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#5f03ff] dark:text-[#a78bfa]">
                  {s.count}{' '}
                  <span className="text-slate-400 font-normal">{s.time}</span>
                </span>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
