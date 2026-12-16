import { X, Check } from 'lucide-react';

export function NotificationsPopover({
  notifications,
  onAccept,
  onViewAll,
  onClose,
}) {
  const todayItems = notifications.filter((n) => n.group === 'Today');
  const yesterdayItems = notifications.filter((n) => n.group === 'Yesterday');

  return (
    <div className="absolute right-0 top-13 z-50 w-[332px] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl dark:border-white/15 dark:bg-[#111827]">
      <div className="flex items-center justify-between border-b border-black/10 px-4 py-3 dark:border-white/10">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-black dark:text-white">Notifications</h3>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ff0379] px-1.5 text-[11px] font-bold text-white">
            08
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/10 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="max-h-[420px] space-y-4 overflow-y-auto px-4 py-3">
        <div>
          <div className="mb-2 flex justify-center">
            <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
              Today
            </span>
          </div>
          <div className="space-y-3">
            {todayItems.map((n) => (
              <div key={n.id} className="flex items-center justify-between gap-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <img src={n.avatar} alt={n.name} className="h-9 w-9 shrink-0 rounded-full object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-black dark:text-white">
                      {n.name}{' '}
                      <span className="font-normal text-slate-400">{n.time}</span>
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">{n.text}</p>
                  </div>
                </div>
                {n.type === 'request' && (
                  <button
                    type="button"
                    onClick={() => onAccept(n.id)}
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition cursor-pointer ${
                      n.accepted
                        ? 'border-[#5f03ff] bg-[#5f03ff] text-white'
                        : 'border-black/15 bg-white text-slate-700 hover:border-[#5f03ff] dark:border-white/15 dark:bg-[#1e293b] dark:text-slate-200'
                    }`}
                  >
                    <Check className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-dashed border-black/10 pt-3 dark:border-white/10">
          <div className="mb-2 flex justify-center">
            <span className="rounded-full bg-slate-100 px-3 py-0.5 text-xs font-medium text-slate-600 dark:bg-white/10 dark:text-slate-300">
              Yesterday
            </span>
          </div>
          <div className="space-y-3">
            {yesterdayItems.map((n) => (
              <div key={n.id} className="flex items-center gap-2.5">
                <img src={n.avatar} alt={n.name} className="h-9 w-9 shrink-0 rounded-full object-cover" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-black dark:text-white">{n.name}</p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">{n.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onViewAll}
        className="w-full border-t border-black/10 py-3 text-center text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5 cursor-pointer"
      >
        View all
      </button>
    </div>
  );
}
