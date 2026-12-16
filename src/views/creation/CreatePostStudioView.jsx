import {
  X,
  Upload,
  Sparkles,
  ImagePlus,
  Type,
  Music,
  Sliders,
  MapPin,
  Users,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { USER_PROFILE } from '../../models/ProfileSettingsModel';

export function CreatePostStudioView({ creation, onClose }) {
  const titleMap = {
    post: 'Create a post',
    short: 'Create a short',
    story: 'Create a story',
    hashtag: 'Create a #Hashtag',
    'verified-voice': 'Verified voice',
  };

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-4 sm:px-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white dark:border-white/15 dark:bg-[#111827] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
          <h1 className="text-lg font-bold text-black dark:text-white">
            {titleMap[creation.postKind] || 'Create a post'}
          </h1>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-black/10 bg-white p-1 text-xs font-semibold dark:border-white/15 dark:bg-[#111827]">
          {['dropzone', 'editor', 'details'].map((s, idx) => (
            <button
              key={s}
              type="button"
              onClick={() => creation.setStep(s)}
              className={`rounded-full px-3 py-1 capitalize cursor-pointer ${
                creation.step === s
                  ? 'bg-[#5f03ff] text-white'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {idx + 1}. {s}
            </button>
          ))}
        </div>
      </div>

      {/* Step 1: Dropzone */}
      {creation.step === 'dropzone' && (
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="flex w-full max-w-[460px] flex-col items-center justify-center rounded-3xl border-2 border-dashed border-slate-300 bg-white p-12 text-center shadow-xs dark:border-slate-700 dark:bg-[#111827]">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2eefd] text-[#5f03ff] dark:bg-[#5f03ff]/25 dark:text-[#a78bfa]">
              <Upload className="h-7 w-7" />
            </span>
            <p className="mt-4 text-sm font-medium text-black dark:text-white">
              Drag (or) Select photos & videos here
            </p>
            <button
              type="button"
              onClick={() => creation.setStep('editor')}
              className="mt-5 rounded-xl bg-black px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-[#5f03ff] cursor-pointer"
            >
              Select from computer
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Full Studio Editor */}
      {creation.step === 'editor' && (
        <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr_300px] gap-4">
          {/* Left: Filters + Import Media */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#111827]">
              <h2 className="mb-3 flex items-center gap-2 text-xs font-bold text-black dark:text-white">
                <Sparkles className="h-4 w-4 text-[#5f03ff]" /> Filters
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {creation.filters.map((f) => {
                  const active = creation.activeFilter.id === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => creation.setActiveFilter(f)}
                      className={`text-center cursor-pointer ${
                        active ? 'text-[#5f03ff] font-bold' : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <div
                        className={`h-14 overflow-hidden rounded-lg border-2 ${
                          active ? 'border-[#5f03ff]' : 'border-transparent'
                        }`}
                      >
                        <img
                          src={creation.selectedMedia.src}
                          alt={f.name}
                          style={{ filter: f.css }}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <span className="mt-1 block text-[11px]">{f.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#111827]">
              <h2 className="mb-3 flex items-center gap-2 text-xs font-bold text-black dark:text-white">
                <ImagePlus className="h-4 w-4 text-[#5f03ff]" /> Import Media
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {creation.gallery.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => creation.setSelectedMedia(g)}
                    className={`relative h-20 overflow-hidden rounded-xl border-2 cursor-pointer ${
                      creation.selectedMedia.id === g.id
                        ? 'border-[#5f03ff]'
                        : 'border-transparent'
                    }`}
                  >
                    <img src={g.src} alt={g.label} className="h-full w-full object-cover" />
                    <span className="absolute inset-x-0 bottom-0 bg-black/55 px-1.5 py-0.5 text-[10px] text-white">
                      {g.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Center: Canvas Preview + Audio Trimmer */}
          <div className="flex flex-col gap-4">
            <div className="relative flex flex-1 min-h-[340px] items-center justify-center overflow-hidden rounded-2xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#111827]">
              <img
                src={creation.selectedMedia.src}
                alt="Preview"
                style={{
                  filter: `${creation.activeFilter.css === 'none' ? '' : creation.activeFilter.css} brightness(${creation.brightness}%) contrast(${creation.contrast}%)`,
                }}
                className="max-h-[400px] w-full rounded-xl object-cover"
              />
              {creation.overlayText && (
                <p
                  style={{ color: creation.textColor, textAlign: creation.textAlign }}
                  className="pointer-events-none absolute inset-x-8 text-3xl font-extrabold italic drop-shadow-lg"
                >
                  {creation.overlayText}
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#111827]">
              <div className="mb-3 flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs font-bold text-black dark:text-white">
                  <Music className="h-4 w-4 text-[#5f03ff]" /> Audio
                </span>
                <span className="text-[11px] font-semibold text-slate-400">Trending ↗</span>
              </div>
              <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-2">
                {creation.tracks.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => creation.setSelectedAudio(t)}
                    className={`flex shrink-0 items-center gap-2.5 rounded-xl border p-2 text-left cursor-pointer ${
                      creation.selectedAudio.id === t.id
                        ? 'border-[#5f03ff] bg-[#f2eefd] dark:bg-[#5f03ff]/20'
                        : 'border-black/10 dark:border-white/10'
                    }`}
                  >
                    <img src={t.cover} alt={t.title} className="h-9 w-9 rounded-lg object-cover" />
                    <div>
                      <p className="text-xs font-semibold text-black dark:text-white">{t.title}</p>
                      <p className="text-[10px] text-slate-500">
                        {t.artist} | {t.duration}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-3 flex justify-center">
                <button
                  type="button"
                  onClick={() => creation.setStep('details')}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#5f03ff] px-8 text-xs font-semibold text-white hover:bg-[#4900cc] cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" /> Next: Share
                </button>
              </div>
            </div>
          </div>

          {/* Right: Text & Image Edit Controls */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-black/10 bg-white p-4 space-y-3 dark:border-white/10 dark:bg-[#111827]">
              <h2 className="flex items-center gap-2 text-xs font-bold text-black dark:text-white">
                <Type className="h-4 w-4 text-[#5f03ff]" /> Text Overlay
              </h2>
              <input
                type="text"
                value={creation.overlayText}
                onChange={(e) => creation.setOverlayText(e.target.value)}
                className="w-full rounded-xl border border-black/10 bg-transparent px-3 py-2 text-xs outline-none dark:border-white/15"
              />
              <div className="flex items-center gap-2">
                {['#FFFFFF', '#FFEE00', '#5F03FF', '#FF0379'].map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => creation.setTextColor(col)}
                    style={{ backgroundColor: col }}
                    className={`h-6 w-6 rounded-full border cursor-pointer ${
                      creation.textColor === col ? 'ring-2 ring-[#5f03ff]' : 'border-slate-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white p-4 space-y-3 dark:border-white/10 dark:bg-[#111827]">
              <h2 className="flex items-center gap-2 text-xs font-bold text-black dark:text-white">
                <Sliders className="h-4 w-4 text-[#5f03ff]" /> Image Edit
              </h2>
              <label className="block text-xs">
                <div className="mb-1 flex justify-between">
                  <span>Brightness</span>
                  <span>{creation.brightness}%</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="140"
                  value={creation.brightness}
                  onChange={(e) => creation.setBrightness(Number(e.target.value))}
                  className="w-full accent-[#5f03ff]"
                />
              </label>
              <label className="block text-xs">
                <div className="mb-1 flex justify-between">
                  <span>Contrast</span>
                  <span>{creation.contrast}%</span>
                </div>
                <input
                  type="range"
                  min="60"
                  max="140"
                  value={creation.contrast}
                  onChange={(e) => creation.setContrast(Number(e.target.value))}
                  className="w-full accent-[#5f03ff]"
                />
              </label>
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Final Post Details / Share Sheet */}
      {creation.step === 'details' && (
        <div className="mx-auto max-w-[680px] rounded-3xl border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#111827]">
          <div className="mb-4 flex items-center gap-3">
            <img src={USER_PROFILE.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
            <span className="text-sm font-bold text-black dark:text-white">
              {USER_PROFILE.name}
            </span>
          </div>

          <div className="mb-4 overflow-hidden rounded-2xl">
            <img
              src={creation.selectedMedia.src}
              alt=""
              className="h-56 w-full object-cover"
            />
          </div>

          <label className="block">
            <span className="text-xs font-semibold text-black dark:text-white">Message</span>
            <textarea
              rows={4}
              maxLength={3000}
              value={creation.caption}
              onChange={(e) => creation.setCaption(e.target.value)}
              placeholder="Write a caption..."
              className="mt-1.5 w-full rounded-2xl border border-black/15 bg-transparent p-3.5 text-sm outline-none focus:border-[#5f03ff] dark:border-white/15"
            />
            <span className="block text-right text-[11px] text-slate-400">
              {creation.caption.length}/3000
            </span>
          </label>

          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex items-center gap-2 rounded-xl border border-black/15 px-3 py-2.5 text-xs dark:border-white/15">
              <MapPin className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={creation.location}
                onChange={(e) => creation.setLocation(e.target.value)}
                placeholder="Add location"
                className="w-full bg-transparent outline-none"
              />
            </label>
            <div className="flex items-center gap-2 rounded-xl border border-black/15 px-3 py-2.5 text-xs text-slate-500 dark:border-white/15">
              <Users className="h-4 w-4 text-slate-400" />
              <span>Music: {creation.selectedAudio.title}</span>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={creation.publishPost}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#5f03ff] px-8 text-sm font-semibold text-white hover:bg-[#4900cc] cursor-pointer"
            >
              <Send className="h-4 w-4" /> Post
            </button>
          </div>

          {creation.publishedBanner && (
            <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-emerald-50 py-2.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" /> Post shared to your INFLIQ feed!
            </div>
          )}
        </div>
      )}
    </div>
  );
}
