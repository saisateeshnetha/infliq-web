import { Heart, Sparkles, MoreVertical } from 'lucide-react';

export function CommunityHomeView({ community }) {
  return (
    <div className="mx-auto w-full max-w-[780px] space-y-5 px-3 py-4 sm:px-6">
      {community.featured.map((group) => (
        <article
          key={group.id}
          className="overflow-hidden rounded-[25px] border border-black/5 bg-white p-5 shadow-xs dark:border-white/10 dark:bg-[#111827]"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${group.badgeBg} ${group.badgeColor}`}
              >
                {group.id === 'comm-health' ? (
                  <Heart className="h-5 w-5 fill-current" />
                ) : (
                  <Sparkles className="h-5 w-5" />
                )}
              </span>
              <h2 className="text-base font-bold text-black dark:text-white">{group.name}</h2>
            </div>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-[#1e293b] cursor-pointer"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
          </div>

          <div className="h-48 sm:h-56 overflow-hidden rounded-2xl">
            <img src={group.image} alt={group.name} className="h-full w-full object-cover" />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {group.description}
          </p>

          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center -space-x-2">
              {group.members.map((m, i) => (
                <img
                  key={i}
                  src={m}
                  alt=""
                  className="h-9 w-9 rounded-full border-2 border-white object-cover dark:border-[#111827]"
                />
              ))}
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#f2eefd] text-xs font-bold text-[#5f03ff] dark:border-[#111827] dark:bg-[#5f03ff]/30 dark:text-[#a78bfa]">
                {group.extraCount}
              </span>
            </div>

            <button
              type="button"
              onClick={() => community.toggleJoinFeatured(group.id)}
              className={`rounded-full px-7 py-2 text-xs font-semibold transition cursor-pointer ${
                group.joined
                  ? 'border border-black/15 bg-slate-100 text-black dark:border-white/15 dark:bg-[#1e293b] dark:text-white'
                  : 'bg-black text-white hover:bg-slate-800 dark:bg-[#5f03ff] dark:hover:bg-[#4900cc]'
              }`}
            >
              {group.joined ? 'Joined' : 'Join'}
            </button>
          </div>
        </article>
      ))}

      <div className="pt-2 text-center">
        <button
          type="button"
          onClick={() => community.setViewMode('directory')}
          className="text-sm font-bold text-black hover:text-[#5f03ff] dark:text-white dark:hover:text-[#a78bfa] cursor-pointer"
        >
          View All Groups
        </button>
      </div>
    </div>
  );
}
