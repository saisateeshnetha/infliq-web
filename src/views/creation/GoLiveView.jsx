import { X, Volume2, VolumeX, Heart, Send } from 'lucide-react';
import { MEDIA } from '../../models/MediaModel';
import { USER_PROFILE } from '../../models/ProfileSettingsModel';

export function GoLiveView({ creation, onClose }) {
  return (
    <main className="relative flex min-h-screen flex-col md:flex-row bg-black text-white">
      {/* Top Bar */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between p-5">
        <div className="flex items-center gap-3">
          <img
            src={USER_PROFILE.avatar}
            alt={USER_PROFILE.name}
            className="h-10 w-10 rounded-full border border-white/30 object-cover"
          />
          <span className="text-sm font-semibold">{USER_PROFILE.name}</span>
          <span className="rounded-md bg-[#ff0360] px-2.5 py-0.5 text-[11px] font-bold tracking-wider">
            LIVE
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={creation.toggleMute}
            aria-label={creation.isMuted ? 'Unmute' : 'Mute'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
          >
            {creation.isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="End live"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Host Broadcast Canvas */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black pt-16">
        <img
          src={MEDIA.liveHost}
          alt="Live host"
          className="h-[55vh] md:h-[85vh] w-full max-w-[780px] object-cover"
        />
        <span className="absolute top-20 right-6 rounded-md bg-[#ff0360] px-3 py-1 text-xs font-bold">
          LIVE
        </span>
      </div>

      {/* Live Chat Panel */}
      <aside className="flex h-[45vh] md:h-screen w-full md:w-[390px] shrink-0 flex-col justify-between border-t md:border-t-0 md:border-l border-white/10 bg-[#07070a]/95 p-5 pt-6 md:pt-20">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff0360] px-3 py-1 text-xs font-semibold text-white">
            ★ Design discussion
          </span>
        </div>

        <div className="my-4 flex-1 space-y-2.5 overflow-y-auto pr-2">
          {creation.liveMessages.map((m) => (
            <p key={m.id} className="text-xs leading-relaxed">
              <span className="font-bold text-white">{m.user}:</span>{' '}
              <span className="text-slate-300">{m.text}</span>
            </p>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            creation.sendLiveMessage();
          }}
          className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3"
        >
          <input
            type="text"
            value={creation.liveInput}
            onChange={(e) => creation.setLiveInput(e.target.value)}
            placeholder="Type message"
            className="w-full bg-transparent text-xs text-white outline-none placeholder:text-slate-400"
          />
          <button type="submit" className="text-white/80 hover:text-white cursor-pointer">
            <Send className="h-4 w-4" />
          </button>
          <Heart className="h-5 w-5 fill-[#ff0379] text-[#ff0379]" />
        </form>
      </aside>
    </main>
  );
}
