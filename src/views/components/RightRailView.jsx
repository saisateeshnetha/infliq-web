import { X, Check, Heart } from 'lucide-react';
import { MEDIA } from '../../models/MediaModel';

export function RightRailView({
  requests,
  popularProfiles,
  onAcceptRequest,
  onDeclineRequest,
  onToggleFollow,
  onViewAllRequests,
}) {
  const pendingCount = requests.filter((r) => r.status === 'pending').length;

  return (
    <aside className="hidden xl:flex w-[320px] 2xl:w-[360px] shrink-0 flex-col gap-5 py-4 pr-5">
      {/* Friend Requests */}
      <section>
        <div className="mb-3 flex items-center gap-2">
          <h3 className="text-[15px] font-semibold text-black dark:text-slate-100">
            Requests
          </h3>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ff0379] px-1.5 text-[11px] font-bold text-white">
            {String(pendingCount || 8).padStart(2, '0')}
          </span>
        </div>

        <div className="space-y-3">
          {requests.map((req) => (
            <div key={req.id} className="flex items-center justify-between gap-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <img
                  src={req.avatar}
                  alt={req.name}
                  className="h-9 w-9 shrink-0 rounded-full object-cover"
                />
                <p className="truncate text-xs text-slate-600 dark:text-slate-400">
                  <span className="font-semibold text-black dark:text-white">{req.name}</span>{' '}
                  {req.action}
                </p>
              </div>

              {req.status === 'accepted' ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <Check className="h-3 w-3" /> Accepted
                </span>
              ) : (
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onAcceptRequest(req.id)}
                    className="rounded-lg border border-black/15 bg-white px-2.5 py-1 text-xs font-medium text-black transition hover:border-[#5f03ff] hover:text-[#5f03ff] dark:border-white/15 dark:bg-[#1e293b] dark:text-slate-100 cursor-pointer"
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeclineRequest(req.id)}
                    aria-label="Decline request"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-black/10 bg-white text-slate-500 hover:bg-slate-100 dark:border-white/15 dark:bg-[#1e293b] dark:text-slate-400 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onViewAllRequests}
          className="mt-3 w-full text-center text-xs font-medium text-slate-600 hover:text-[#5f03ff] dark:text-slate-400 dark:hover:text-[#a78bfa] cursor-pointer"
        >
          View all
        </button>
      </section>

      <div className="h-px bg-black/10 dark:bg-white/10" />

      {/* Popular Profiles */}
      <section>
        <h3 className="mb-3 text-[15px] font-semibold text-black dark:text-slate-100">
          Popular Profiles
        </h3>
        <div className="space-y-3">
          {popularProfiles.map((prof) => (
            <div key={prof.id} className="flex items-center justify-between gap-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <img
                  src={prof.avatar}
                  alt={prof.name}
                  className="h-9 w-9 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-black dark:text-slate-100">
                    {prof.name}
                  </p>
                  <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {prof.location}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggleFollow(prof.id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  prof.following
                    ? 'border border-black/15 bg-slate-100 text-slate-800 dark:border-white/15 dark:bg-[#1e293b] dark:text-slate-200'
                    : 'bg-[#5f03ff] text-white hover:bg-[#4900cc]'
                }`}
              >
                {prof.following ? 'Following' : '+ Follow'}
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={onViewAllRequests}
          className="mt-3 w-full text-center text-xs font-medium text-slate-600 hover:text-[#5f03ff] dark:text-slate-400 dark:hover:text-[#a78bfa] cursor-pointer"
        >
          View all
        </button>
      </section>

      <div className="h-px bg-black/10 dark:bg-white/10" />

      {/* Active Followers Summary Card */}
      <section className="rounded-2xl border border-black/10 bg-white p-4 shadow-xs dark:border-white/10 dark:bg-[#111827]">
        <div className="mb-3 flex -space-x-2.5 overflow-hidden">
          {MEDIA.avatars.map((av, idx) => (
            <img
              key={idx}
              src={av}
              alt=""
              className="h-10 w-10 rounded-full border-2 border-white object-cover dark:border-[#111827]"
            />
          ))}
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold tracking-tight text-black dark:text-white">
            184.5K
          </span>
          <span className="text-base text-slate-500 dark:text-slate-400">Followers</span>
        </div>
        <p className="mt-0.5 text-xs font-semibold text-black dark:text-slate-200">
          Active now on your profile
        </p>
      </section>

      {/* Charity Promo Banner */}
      <section className="relative h-[168px] overflow-hidden rounded-[18px] bg-slate-900 text-white shadow-sm">
        <img
          src={MEDIA.charityBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-y-0 right-0 w-2/5 bg-gradient-to-l from-amber-500/40 via-pink-600/70 to-transparent" />
        <img
          src={MEDIA.charityChild}
          alt=""
          className="absolute right-0 bottom-0 h-full w-32 object-cover object-top"
        />
        <div className="relative z-10 flex h-full w-3/5 flex-col justify-between p-4">
          <p className="text-lg leading-tight font-semibold">
            You have the power to <span className="font-black text-[#ffee00]">CHANGE</span>{' '}
            someone’s life today.
          </p>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white bg-[#ff0379]">
            <Heart className="h-4 w-4 fill-white text-white" />
          </span>
        </div>
      </section>
    </aside>
  );
}
