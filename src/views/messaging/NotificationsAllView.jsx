import { ArrowLeft, Check, SlidersHorizontal } from 'lucide-react';

export function NotificationsAllView({ notifications, onAccept, onBack }) {
  const today = notifications.filter((n) => n.group === 'Today');
  const yesterday = notifications.filter((n) => n.group === 'Yesterday');

  return (
    <div className="mx-auto w-full max-w-[780px] px-4 py-5 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-black/10 dark:border-white/15 dark:bg-[#111827] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <h1 className="text-xl font-bold text-black dark:text-white">Notifications</h1>
          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#ff0379] px-2 text-xs font-bold text-white">
            08
          </span>
        </div>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-black/10 dark:border-white/15 dark:bg-[#111827] cursor-pointer"
        >
          <SlidersHorizontal className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-6 rounded-3xl border border-black/5 bg-white p-5 shadow-xs dark:border-white/10 dark:bg-[#111827]">
        <div>
          <div className="mb-3 flex justify-center">
            <span className="rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">
              Today
            </span>
          </div>
          <div className="divide-y divide-black/5 dark:divide-white/10">
            {today.map((n) => (
              <div key={n.id} className="flex items-center justify-between gap-3 py-3.5">
                <div className="flex items-center gap-3">
                  <img src={n.avatar} alt={n.name} className="h-11 w-11 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold text-black dark:text-white">
                      {n.name} <span className="font-normal text-slate-400">{n.time}</span>
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{n.text}</p>
                  </div>
                </div>
                {n.type === 'request' && (
                  <button
                    type="button"
                    onClick={() => onAccept(n.id)}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition cursor-pointer ${
                      n.accepted
                        ? 'border-[#5f03ff] bg-[#5f03ff] text-white'
                        : 'border-slate-300 text-slate-500 hover:border-[#5f03ff] dark:border-slate-600'
                    }`}
                  >
                    <Check className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3 flex justify-center">
            <span className="rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">
              Yesterday
            </span>
          </div>
          <div className="divide-y divide-black/5 dark:divide-white/10">
            {yesterday.map((n) => (
              <div key={n.id} className="flex items-center gap-3 py-3.5">
                <img src={n.avatar} alt={n.name} className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-black dark:text-white">{n.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{n.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
