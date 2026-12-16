import {
  X,
  Clock,
  Globe,
  Ticket,
  Info,
  MapPin,
  Users,
  Smile,
  Shield,
  DoorOpen,
  CheckCircle2,
} from 'lucide-react';

export function EventDetailModal({ event, bookedEventId, onBookEvent, onClose }) {
  if (!event) return null;
  const isBooked = bookedEventId === event.id;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-0 md:p-6 backdrop-blur-xs">
      <div className="relative flex h-full w-full max-w-[1220px] flex-col md:flex-row overflow-hidden bg-white md:rounded-3xl dark:bg-[#0f172a]">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 left-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow dark:bg-[#1e293b] dark:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Poster */}
        <div className="relative flex flex-1 flex-col items-center justify-center bg-[#f4f4f6] p-8 dark:bg-[#080c15]">
          <div className="relative w-full max-w-[340px] overflow-hidden rounded-[28px] border-4 border-white shadow-2xl dark:border-[#1e293b]">
            <img src={event.image} alt={event.title} className="aspect-[3/4] w-full object-cover" />
            <div className="absolute top-4 left-4 overflow-hidden rounded-lg bg-white text-center shadow">
              <div className="bg-rose-500 px-2.5 py-0.5 text-[10px] font-bold text-white">
                {event.month}
              </div>
              <div className="px-2.5 py-0.5 text-sm font-bold text-black">{event.day}</div>
            </div>
          </div>
          <div className="mt-4 flex -space-x-2">
            {event.avatars.map((av, i) => (
              <img
                key={i}
                src={av}
                alt=""
                className="h-10 w-10 rounded-full border-2 border-white object-cover dark:border-[#080c15]"
              />
            ))}
          </div>
        </div>

        {/* Right Event Details */}
        <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6 md:p-10">
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-black dark:text-white">{event.title}</h2>
              <p className="mt-1 text-xs font-semibold text-[#5f03ff] dark:text-[#a78bfa]">
                About Event
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {event.description}
              </p>
            </div>

            <div>
              <h3 className="mb-3 text-sm font-bold text-black dark:text-white">Things to Know</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700 dark:text-slate-300">
                {(event.facts || [
                  { label: 'Duration 5 Hours', icon: 'clock' },
                  { label: 'Event in English', icon: 'globe' },
                  { label: 'Layout Outdoor', icon: 'map' },
                  { label: 'Kid Friendly', icon: 'smile' },
                ]).map((f, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    {f.icon === 'clock' && <Clock className="h-4 w-4 text-slate-400" />}
                    {f.icon === 'globe' && <Globe className="h-4 w-4 text-slate-400" />}
                    {f.icon === 'ticket' && <Ticket className="h-4 w-4 text-slate-400" />}
                    {f.icon === 'info' && <Info className="h-4 w-4 text-slate-400" />}
                    {f.icon === 'map' && <MapPin className="h-4 w-4 text-slate-400" />}
                    {f.icon === 'users' && <Users className="h-4 w-4 text-slate-400" />}
                    {f.icon === 'smile' && <Smile className="h-4 w-4 text-slate-400" />}
                    {f.icon === 'shield' && <Shield className="h-4 w-4 text-slate-400" />}
                    <span>{f.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-black/10 p-4 dark:border-white/10">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 dark:border-white/10">
                  <MapPin className="h-4 w-4" />
                </span>
                <p className="text-xs font-semibold text-black dark:text-white">
                  {event.address}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-black/10 dark:border-white/10">
                  <DoorOpen className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-black dark:text-white">
                    {event.gatesOpen || 'Gates open at 4 PM'}
                  </p>
                  <p className="text-[11px] text-slate-400">View full schedule & timeline</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-5 dark:border-white/10">
            <div>
              <span className="text-2xl font-bold text-black dark:text-white">{event.price}</span>{' '}
              <span className="text-xs text-slate-400">onwards</span>
            </div>

            <button
              type="button"
              onClick={() => onBookEvent(event.id)}
              className={`inline-flex h-11 items-center gap-2 rounded-xl px-6 text-sm font-semibold text-white transition cursor-pointer ${
                isBooked ? 'bg-emerald-600' : 'bg-[#5f03ff] hover:bg-[#4900cc]'
              }`}
            >
              {isBooked ? (
                <>
                  <CheckCircle2 className="h-4 w-4" /> Booked
                </>
              ) : (
                'Book Event'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
