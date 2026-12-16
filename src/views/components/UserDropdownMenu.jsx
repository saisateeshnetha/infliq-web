import { Settings, HelpCircle, Accessibility, LogOut, User, Sun, Moon } from 'lucide-react';

export function UserDropdownMenu({
  isDark,
  onToggleTheme,
  onOpenProfile,
  onOpenSettings,
  onSignOut,
}) {
  return (
    <div className="absolute right-0 top-13 z-50 w-64 overflow-hidden rounded-2xl border border-black/10 bg-white p-2 shadow-2xl dark:border-white/15 dark:bg-[#111827]">
      <button
        type="button"
        onClick={onOpenProfile}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10 cursor-pointer"
      >
        <User className="h-4 w-4 text-slate-500 dark:text-slate-400" />
        <span>My Profile</span>
      </button>

      <button
        type="button"
        onClick={() => onOpenSettings('personal-info')}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10 cursor-pointer"
      >
        <Settings className="h-4 w-4 text-slate-500 dark:text-slate-400" />
        <span>Settings / Privacy</span>
      </button>

      <button
        type="button"
        onClick={() => onOpenSettings('help')}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10 cursor-pointer"
      >
        <HelpCircle className="h-4 w-4 text-slate-500 dark:text-slate-400" />
        <span>Help & Support</span>
      </button>

      <button
        type="button"
        onClick={() => onOpenSettings('accessibility')}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10 cursor-pointer"
      >
        <Accessibility className="h-4 w-4 text-slate-500 dark:text-slate-400" />
        <span>Accessibility</span>
      </button>

      <button
        type="button"
        onClick={onToggleTheme}
        className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-white/10 cursor-pointer"
      >
        <span className="flex items-center gap-3">
          {isDark ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-[#5f03ff]" />
          )}
          <span>{isDark ? 'Light Theme' : 'Dark Theme'}</span>
        </span>
        <span className="rounded-full bg-[#f2eefd] px-2 py-0.5 text-[11px] font-semibold text-[#5f03ff] dark:bg-[#5f03ff]/25 dark:text-[#a78bfa]">
          {isDark ? 'Dark' : 'White'}
        </span>
      </button>

      <div className="my-1 h-px bg-black/10 dark:bg-white/10" />

      <button
        type="button"
        onClick={onSignOut}
        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10 cursor-pointer"
      >
        <LogOut className="h-4 w-4" />
        <span>Sign out</span>
      </button>
    </div>
  );
}
