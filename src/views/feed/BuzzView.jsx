export function BuzzView({ buzzItems }) {
  return (
    <div className="mx-auto w-full max-w-[900px] px-3 py-4 sm:px-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-black dark:text-white">Buzz</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Visual highlights trending across INFLIQ right now
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 auto-rows-[160px] sm:auto-rows-[185px] gap-2.5">
        {buzzItems.map((item) => (
          <figure
            key={item.id}
            className={`group relative overflow-hidden rounded-2xl bg-slate-200 dark:bg-[#111827] ${item.span}`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 opacity-0 transition group-hover:opacity-100">
              <p className="text-xs font-semibold text-white">{item.title}</p>
              <p className="text-[11px] text-white/80">by {item.creator}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
