import { X, Check, Send } from 'lucide-react';
import { USER_PROFILE } from '../../models/ProfileSettingsModel';
import { VerifiedBadge } from '../components/VerifiedBadge';

export function SharePostModal({
  pin,
  friends,
  selectedFriends,
  onToggleFriend,
  shareNote,
  onChangeNote,
  shareSent,
  onSend,
  onClose,
}) {
  if (!pin) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-0 md:p-6 backdrop-blur-xs">
      <div className="relative flex h-full w-full max-w-[1200px] flex-col md:flex-row overflow-hidden bg-white md:rounded-3xl dark:bg-[#0f172a]">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 left-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow dark:bg-[#1e293b] dark:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-1 items-center justify-center bg-[#f4f4f6] p-8 dark:bg-[#080c15]">
          <img
            src={pin.image}
            alt={pin.author}
            className="max-h-[45vh] md:max-h-[75vh] w-full max-w-[540px] rounded-2xl object-cover shadow-2xl"
          />
        </div>

        <aside className="flex w-full md:w-[420px] shrink-0 flex-col border-l border-black/10 bg-white dark:border-white/10 dark:bg-[#0f172a]">
          <div className="border-b border-black/10 p-5 dark:border-white/10">
            <div className="flex items-center gap-2.5">
              <img src={pin.avatar} alt={pin.author} className="h-9 w-9 rounded-full object-cover" />
              <span className="font-semibold text-black dark:text-white">{pin.author}</span>
              <VerifiedBadge />
            </div>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Verified location update · {pin.location}
            </p>
          </div>

          <div className="flex-1 space-y-2.5 overflow-y-auto p-5">
            <h3 className="text-sm font-bold text-black dark:text-white">Share to friends</h3>
            {friends.map((f) => {
              const checked = selectedFriends.includes(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onToggleFriend(f.id)}
                  className="flex w-full items-center justify-between rounded-2xl border border-black/10 px-3.5 py-2.5 text-left transition hover:border-[#5f03ff] dark:border-white/10 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <img src={f.avatar} alt={f.name} className="h-9 w-9 rounded-full object-cover" />
                    <div>
                      <p className="text-xs font-semibold text-black dark:text-white">{f.name}</p>
                      <p className="text-[11px] text-slate-400">{f.location}</p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full border ${
                      checked
                        ? 'border-[#5f03ff] bg-[#5f03ff] text-white'
                        : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 border-t border-black/10 p-4 dark:border-white/10">
            <img src={USER_PROFILE.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
            <input
              type="text"
              value={shareNote}
              onChange={(e) => onChangeNote(e.target.value)}
              placeholder="Type Comment"
              className="flex-1 bg-transparent text-sm text-black outline-none placeholder:text-slate-400 dark:text-white"
            />
            <button
              type="button"
              onClick={onSend}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#5f03ff] px-4 text-xs font-semibold text-white hover:bg-[#4900cc] cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{shareSent ? 'Sent!' : 'Send'}</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
