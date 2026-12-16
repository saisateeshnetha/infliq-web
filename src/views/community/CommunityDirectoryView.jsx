import { ArrowLeft, Heart, MapPin, Search, Sparkles } from 'lucide-react';

export function CommunityDirectoryView({ community }) {
  const regions = ['All Regions', 'INDIA', 'USA', 'UK', 'AUS', 'CHINA', 'JAPAN'];

  return (
    <div className="mx-auto w-full max-w-[1440px] space-y-6 px-4 py-4 sm:px-6">
      {/* Top Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => community.setViewMode('home')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white dark:border-white/15 dark:bg-[#111827] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <h1 className="text-xl font-bold text-black dark:text-white">Communities</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 shadow-xs dark:border-white/15 dark:bg-[#111827]">
          <MapPin className="h-4 w-4 text-slate-400" />
          <select
            value={community.countryFilter}
            onChange={(e) => community.setCountryFilter(e.target.value)}
            className="bg-transparent text-xs font-medium outline-none dark:bg-[#111827]"
          >
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <span className="h-4 w-px bg-black/10 dark:bg-white/10" />
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={community.searchTerm}
            onChange={(e) => community.setSearchTerm(e.target.value)}
            placeholder="Search communities..."
            className="w-36 sm:w-48 bg-transparent text-xs outline-none"
          />
        </div>
      </div>

      {/* 5-Column Directory Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {community.filteredDirectory.map((c) => (
          <article
            key={c.id}
            className="overflow-hidden rounded-2xl border border-black/5 bg-white p-3.5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-[#111827]"
          >
            <div className="relative h-28 overflow-hidden rounded-xl">
              <img src={c.image} alt={c.name} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => community.toggleBookmarkDirectory(c.id)}
                className="absolute top-2 right-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow dark:bg-[#0f172a]/90 dark:text-white cursor-pointer"
              >
                <Heart
                  className={`h-3.5 w-3.5 ${
                    c.bookmarked ? 'fill-[#ff0379] text-[#ff0379]' : ''
                  }`}
                />
              </button>
            </div>

            <div className="-mt-6 relative z-10 flex justify-center">
              <span
                className={`inline-flex h-12 w-12 items-center justify-center rounded-full border-4 border-white shadow dark:border-[#111827] ${c.accent}`}
              >
                <Sparkles className="h-5 w-5" />
              </span>
            </div>

            <div className="mt-2 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold text-black dark:text-white">
                  {c.name}
                </h2>
                <p className="text-[11px] font-semibold text-[#5f03ff] dark:text-[#a78bfa]">
                  {c.country}
                </p>
              </div>
              <div className="flex -space-x-2">
                {c.members.map((m, idx) => (
                  <img
                    key={idx}
                    src={m}
                    alt=""
                    className="h-6 w-6 rounded-full border border-white object-cover dark:border-[#111827]"
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => community.toggleJoinDirectory(c.id)}
              className={`mt-3 w-full rounded-full py-2 text-xs font-semibold transition cursor-pointer ${
                c.joined
                  ? 'border border-black/15 bg-slate-100 text-black dark:border-white/15 dark:bg-[#1e293b] dark:text-white'
                  : 'bg-black text-white hover:bg-slate-800 dark:bg-[#5f03ff] dark:hover:bg-[#4900cc]'
              }`}
            >
              {c.joined ? 'Joined' : 'Join'}
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
