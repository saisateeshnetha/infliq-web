import { Film, Tv } from 'lucide-react';
import { ShortsView } from './ShortsView';
import { VisionBrowseView } from './VisionBrowseView';
import { VisionWatchView } from './VisionWatchView';

export function VideosHubView({ videos }) {
  const isShorts = videos.mode === 'shorts';

  return (
    <div className="w-full px-3 py-3 sm:px-6">
      {/* Sub-header tabs: Shorts | Vision */}
      <div className="mb-4 flex items-center justify-between border-b border-black/10 dark:border-white/10">
        <div className="flex items-center gap-8 sm:gap-14 mx-auto md:mx-0">
          <button
            type="button"
            onClick={() => {
              videos.setWatchingVideo(null);
              videos.setMode('shorts');
            }}
            className={`relative inline-flex items-center gap-2 pb-3 text-sm font-semibold transition cursor-pointer ${
              isShorts
                ? 'text-[#5f03ff] dark:text-[#a78bfa]'
                : 'text-slate-500 hover:text-black dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Film className="h-4 w-4" />
            <span>Shorts</span>
            {isShorts && (
              <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-[#5f03ff] dark:bg-[#a78bfa]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => videos.setMode('vision')}
            className={`relative inline-flex items-center gap-2 pb-3 text-sm font-semibold transition cursor-pointer ${
              !isShorts
                ? 'text-[#5f03ff] dark:text-[#a78bfa]'
                : 'text-slate-500 hover:text-black dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <Tv className="h-4 w-4" />
            <span>Vision</span>
            {!isShorts && (
              <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-[#5f03ff] dark:bg-[#a78bfa]" />
            )}
          </button>
        </div>

        {!isShorts && (
          <p className="hidden lg:block pb-3 text-xs text-slate-400">
            Longer stories. More to discover.
          </p>
        )}
      </div>

      {isShorts ? (
        <ShortsView videos={videos} />
      ) : videos.watchingVideo ? (
        <VisionWatchView videos={videos} />
      ) : (
        <VisionBrowseView videos={videos} />
      )}
    </div>
  );
}
