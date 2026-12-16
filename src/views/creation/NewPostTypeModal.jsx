import { X, Image, Video, PlayCircle, Send, Hash, ShieldCheck } from 'lucide-react';

function TypeIcon({ icon }) {
  switch (icon) {
    case 'image':
      return <Image className="h-4 w-4" />;
    case 'video':
      return <Video className="h-4 w-4" />;
    case 'play-circle':
      return <PlayCircle className="h-4 w-4" />;
    case 'send':
      return <Send className="h-4 w-4" />;
    case 'hash':
      return <Hash className="h-4 w-4" />;
    default:
      return <ShieldCheck className="h-4 w-4" />;
  }
}

export function NewPostTypeModal({ open, postTypes, onSelectType, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/55 backdrop-blur-xs">
      <div className="w-full md:max-w-[380px] rounded-t-[28px] md:rounded-[28px] border border-black/10 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#111827]">
        <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-slate-300 md:hidden dark:bg-slate-700" />
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-500 dark:text-slate-400">Create</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-1.5">
          {postTypes.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectType(item.id)}
              className="flex w-full items-center gap-3.5 rounded-2xl px-3 py-3 text-left transition hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
            >
              <span
                className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${item.color}`}
              >
                <TypeIcon icon={item.icon} />
              </span>
              <span className="text-[15px] font-medium text-black dark:text-slate-100">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
