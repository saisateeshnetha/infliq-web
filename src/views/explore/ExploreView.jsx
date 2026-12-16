import { Calendar, Plus, Minus, Crosshair, TrendingUp, ChevronRight } from 'lucide-react';
import { EXPLORE_TABS } from '../../models/ExploreModel';
import { VerifiedBadge } from '../components/VerifiedBadge';

export function ExploreView({
  activeTab,
  onSelectTab,
  hashtagFilter,
  onSelectHashtagFilter,
  globalPulsePins,
  verifiedPins,
  filteredHashtags,
  onSelectEvent,
  onSelectVerifiedPin,
}) {
  const hashtagFilters = ['All', 'Technology', 'Design', 'Culture', 'Business'];

  return (
    <div className="mx-auto w-full max-w-[920px] px-3 py-3 sm:px-6">
      {/* Explore Sub-Tabs: Verified | Global Pulse | Hashtags */}
      <div className="mb-4 flex items-center justify-around border-b border-black/10 dark:border-white/10">
        {EXPLORE_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`relative pb-3 text-sm font-semibold transition cursor-pointer ${
                active
                  ? 'text-[#5f03ff] dark:text-[#a78bfa]'
                  : 'text-slate-500 hover:text-black dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              {tab.label}
              {active && (
                <span className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-[#5f03ff] dark:bg-[#a78bfa]" />
              )}
            </button>
          );
        })}
      </div>

      {/* ================= TAB 1 & 2: MAP VIEWS (Global Pulse / Verified) ================= */}
      {(activeTab === 'global-pulse' || activeTab === 'verified') && (
        <div className="relative h-[68vh] min-h-[520px] w-full overflow-hidden rounded-[26px] border border-black/10 bg-[#e6eef3] shadow-sm dark:border-white/10 dark:bg-[#141c2f]">
          {/* Stylized Vector Map Backdrop (adapts to Light & Dark themes) */}
          <svg
            viewBox="0 0 800 700"
            className="h-full w-full object-cover"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect width="800" height="700" className="fill-[#e8f0e6] dark:fill-[#131b2e]" />
            {/* Water bodies */}
            <path
              d="M0,0 L800,0 L800,140 C650,150 520,120 350,170 C200,210 110,190 0,240 Z"
              className="fill-[#8ecae6] dark:fill-[#1d3557]"
            />
            <path
              d="M250,560 C340,510 460,550 540,620 L580,700 L180,700 Z"
              className="fill-[#8ecae6] dark:fill-[#1d3557]"
            />
            {/* Park zones */}
            <ellipse cx="420" cy="400" rx="180" ry="120" className="fill-[#d5ead0] dark:fill-[#1a2e2b]" />
            <ellipse cx="180" cy="440" rx="120" ry="90" className="fill-[#cce6c6] dark:fill-[#182926]" />
            {/* Road grid */}
            <g className="stroke-white dark:stroke-[#28354f]" strokeWidth="6" fill="none">
              <path d="M40,260 Q280,290 520,210 T790,260" />
              <path d="M80,480 Q320,420 560,490 T790,430" />
              <path d="M220,110 Q280,350 240,680" />
              <path d="M490,90 Q460,360 540,680" />
            </g>
            <g className="fill-slate-600/80 dark:fill-slate-400/70 text-[13px] font-semibold tracking-wider">
              <text x="360" y="340">WOODLANDS</text>
              <text x="580" y="300">SEMBAWANG</text>
              <text x="610" y="510">MANDAI</text>
            </g>
          </svg>

          {/* Top-right Date Chip */}
          <div className="absolute top-4 right-4 z-10 inline-flex items-center gap-2 rounded-xl border border-black/10 bg-white/95 px-3.5 py-2 text-xs font-semibold text-black shadow dark:border-white/15 dark:bg-[#0f172a]/95 dark:text-white">
            <span>Today</span>
            <Calendar className="h-3.5 w-3.5" />
          </div>

          {/* Global Pulse Pins */}
          {activeTab === 'global-pulse' &&
            globalPulsePins.map((pin) => (
              <button
                key={pin.id}
                type="button"
                onClick={() => onSelectEvent(pin)}
                style={{ left: pin.x, top: pin.y }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 text-left transition hover:z-20 hover:scale-105 cursor-pointer"
              >
                <div className="relative h-24 w-20 sm:h-28 sm:w-24 overflow-hidden rounded-2xl border-2 border-white bg-white shadow-xl dark:border-[#1e293b]">
                  <img src={pin.image} alt={pin.title} className="h-full w-full object-cover" />
                  <div className="absolute top-1.5 right-1.5 overflow-hidden rounded-md bg-white text-center shadow">
                    <div className="bg-rose-500 px-1.5 py-[1px] text-[8px] font-bold text-white">
                      {pin.month}
                    </div>
                    <div className="px-1.5 py-[1px] text-[10px] font-bold text-black">
                      {pin.day}
                    </div>
                  </div>
                  {pin.count && (
                    <span className="absolute right-1.5 bottom-1.5 rounded-full bg-white px-1.5 py-0.5 text-[10px] font-bold text-black shadow">
                      {pin.count}
                    </span>
                  )}
                </div>
                <div className="mt-1 flex -space-x-1.5 pl-1">
                  {pin.avatars.map((av, i) => (
                    <img
                      key={i}
                      src={av}
                      alt=""
                      className="h-5 w-5 rounded-full border border-white object-cover"
                    />
                  ))}
                </div>
              </button>
            ))}

          {/* Verified Creator Pins */}
          {activeTab === 'verified' &&
            verifiedPins.map((pin) => (
              <button
                key={pin.id}
                type="button"
                onClick={() => onSelectVerifiedPin(pin)}
                style={{ left: pin.x, top: pin.y }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 transition hover:z-20 hover:scale-105 cursor-pointer"
              >
                <div className="relative h-28 w-20 sm:h-32 sm:w-24 overflow-hidden rounded-2xl border-2 border-white shadow-xl dark:border-[#1e293b]">
                  <img src={pin.image} alt={pin.author} className="h-full w-full object-cover" />
                  <span className="absolute top-1.5 right-1.5">
                    <VerifiedBadge className="h-5 w-5" />
                  </span>
                </div>
                <img
                  src={pin.avatar}
                  alt={pin.author}
                  className="mx-auto -mt-4 relative z-10 h-9 w-9 rounded-full border-2 border-white object-cover shadow"
                />
              </button>
            ))}

          {/* Bottom-right Zoom Controls */}
          <div className="absolute right-4 bottom-4 z-10 flex flex-col overflow-hidden rounded-xl border border-black/10 bg-white shadow dark:border-white/15 dark:bg-[#0f172a]">
            <button type="button" aria-label="Locate" className="p-2.5 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer">
              <Crosshair className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Zoom in" className="border-t border-black/10 p-2.5 hover:bg-slate-100 dark:border-white/10 dark:hover:bg-white/10 cursor-pointer">
              <Plus className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Zoom out" className="border-t border-black/10 p-2.5 hover:bg-slate-100 dark:border-white/10 dark:hover:bg-white/10 cursor-pointer">
              <Minus className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* ================= TAB 3: HASHTAGS (LIVE PULSE) ================= */}
      {activeTab === 'hashtags' && (
        <div className="space-y-6 py-2">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-widest text-[#5f03ff] dark:text-[#a78bfa]">
                LIVE PULSE
              </span>
              <span className="text-xs text-slate-400">Updated 2 min ago</span>
            </div>
            <h2 className="mt-1 text-2xl font-bold text-black dark:text-white">Hot right now</h2>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-3xl bg-gradient-to-br from-[#6d26f3] to-[#5f03ff] p-6 text-white shadow-lg shadow-[#5f03ff]/20">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold">
                    TRENDING #1
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold">
                    <TrendingUp className="h-3.5 w-3.5" /> +18%
                  </span>
                </div>
                <p className="mt-8 text-2xl font-bold">#DesignThinking</p>
                <div className="mt-2 flex items-center justify-between text-xs text-white/80">
                  <span>Design</span>
                  <span>24.8M views</span>
                </div>
              </div>

              <div className="rounded-3xl bg-gradient-to-br from-[#ff6a5b] to-[#ff8b6b] p-6 text-white shadow-lg shadow-rose-500/15">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold">
                    FASTEST RISING
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold">
                    <TrendingUp className="h-3.5 w-3.5" /> +12%
                  </span>
                </div>
                <p className="mt-8 text-2xl font-bold">#FutureOfAI</p>
                <div className="mt-2 flex items-center justify-between text-xs text-white/80">
                  <span>Technology</span>
                  <span>18.2M views</span>
                </div>
              </div>
            </div>
          </div>

          {/* Trending Hashtags Leaderboard */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-bold text-black dark:text-white">Trending hashtags</h3>
              <button
                type="button"
                onClick={() => onSelectHashtagFilter('All')}
                className="text-xs font-semibold text-[#5f03ff] dark:text-[#a78bfa] cursor-pointer"
              >
                View all
              </button>
            </div>

            <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto">
              {hashtagFilters.map((chip) => {
                const active = hashtagFilter === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => onSelectHashtagFilter(chip)}
                    className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-black text-white dark:bg-[#5f03ff]'
                        : 'bg-slate-200/70 text-slate-700 hover:bg-slate-200 dark:bg-[#1e293b] dark:text-slate-300'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-black/5 rounded-2xl border border-black/5 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-[#111827]">
              {filteredHashtags.map((item) => (
                <div
                  key={item.rank}
                  className="flex items-center justify-between px-4 py-3.5"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="w-4 text-xs font-semibold text-slate-400">
                      {item.rank}
                    </span>
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold text-white ${item.color}`}
                    >
                      #
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-black dark:text-white">
                        {item.tag}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.category} · {item.status}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-right">
                    <div>
                      <p className="text-sm font-semibold text-black dark:text-white">
                        {item.views}
                      </p>
                      <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        {item.growth}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-slate-400" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
