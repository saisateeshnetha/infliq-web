import {
  Compass,
  Rss,
  Play,
  Users,
  TrendingUp,
  Search,
  Plus,
  Bell,
  MessageSquarePlus,
  MessageCircle,
  SlidersHorizontal,
} from 'lucide-react';
import { PRIMARY_NAV_ITEMS, MOBILE_TAB_ITEMS, ROUTES } from '../../models/NavigationModel';
import { USER_PROFILE } from '../../models/ProfileSettingsModel';
import { BrandMark } from './BrandMark';
import { ThemeToggle } from './ThemeToggle';
import { NotificationsPopover } from './NotificationsPopover';
import { UserDropdownMenu } from './UserDropdownMenu';

function NavIcon({ name, active }) {
  const cls = `h-5 w-5 shrink-0 ${
    active ? 'text-[#5f03ff] dark:text-[#a78bfa]' : 'text-slate-700 dark:text-slate-300'
  }`;
  switch (name) {
    case 'compass':
      return <Compass className={cls} />;
    case 'rss':
      return <Rss className={cls} />;
    case 'play':
      return <Play className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'trending':
      return <TrendingUp className={cls} />;
    default:
      return <Compass className={cls} />;
  }
}

export function AppShellView({
  route,
  isDark,
  onToggleTheme,
  onNavigate,
  searchQuery,
  onSearchChange,
  onOpenCreate,
  chats,
  onOpenChatThread,
  showMessagesRail = true,
  rightRail = null,
  showNotifPopover,
  onToggleNotifPopover,
  showUserMenu,
  onToggleUserMenu,
  onCloseMenus,
  notifications,
  onAcceptNotification,
  onOpenSettings,
  onSignOut,
  children,
}) {
  const isVisionFull = route === ROUTES.VIDEOS;

  return (
    <div className="min-h-screen bg-[#f7f7fa] text-black transition-colors dark:bg-[#0b0f1a] dark:text-slate-100">
      {/* ================= DESKTOP & TABLET TOP HEADER ================= */}
      <header className="sticky top-0 z-40 hidden md:flex h-[74px] items-center justify-between gap-4 border-b border-black/5 bg-white/95 px-6 backdrop-blur dark:border-white/10 dark:bg-[#0b0f1a]/95">
        <button
          type="button"
          onClick={() => onNavigate(ROUTES.FEED)}
          className="cursor-pointer text-left"
        >
          <BrandMark variant="header" isDark={isDark} />
        </button>

        {/* Center Search + New Post */}
        <div className="flex flex-1 max-w-[740px] items-center gap-3">
          <label className="flex h-11 flex-1 items-center gap-2.5 rounded-full border border-black/10 bg-[#f7f7fa] px-4 focus-within:border-[#5f03ff] dark:border-white/10 dark:bg-[#111827]">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={
                route === ROUTES.VIDEOS
                  ? 'Search videos, creators and more'
                  : 'Search creators, posts, communities...'
              }
              className="w-full bg-transparent text-sm text-black outline-none placeholder:text-slate-400 dark:text-slate-100"
            />
            {route === ROUTES.VIDEOS && (
              <SlidersHorizontal className="h-4 w-4 shrink-0 text-slate-400" />
            )}
          </label>

          <button
            type="button"
            onClick={onOpenCreate}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-black px-4 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-[#5f03ff] dark:hover:bg-[#4900cc] cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>{route === ROUTES.VIDEOS ? 'Upload video' : 'New post'}</span>
          </button>
        </div>

        {/* Right Controls: Theme Toggle + Notifications + Avatar */}
        <div className="relative flex items-center gap-2.5">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={onToggleNotifPopover}
            aria-label="Notifications"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-800 hover:bg-slate-200 dark:bg-[#1e293b] dark:text-slate-100 dark:hover:bg-slate-700 cursor-pointer"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-[#ff0379]" />
          </button>

          <button
            type="button"
            onClick={onToggleUserMenu}
            aria-label="Account menu"
            className="h-10 w-10 overflow-hidden rounded-full ring-2 ring-transparent transition hover:ring-[#5f03ff] cursor-pointer"
          >
            <img
              src={USER_PROFILE.avatar}
              alt={USER_PROFILE.name}
              className="h-full w-full object-cover"
            />
          </button>

          {showNotifPopover && (
            <NotificationsPopover
              notifications={notifications}
              onAccept={onAcceptNotification}
              onViewAll={() => onNavigate(ROUTES.NOTIFICATIONS)}
              onClose={onCloseMenus}
            />
          )}

          {showUserMenu && (
            <UserDropdownMenu
              isDark={isDark}
              onToggleTheme={onToggleTheme}
              onOpenProfile={() => onNavigate(ROUTES.PROFILE)}
              onOpenSettings={onOpenSettings}
              onSignOut={() => onNavigate(ROUTES.LOGIN)}
            />
          )}
        </div>
      </header>

      {/* ================= MOBILE TOP HEADER ================= */}
      <header className="sticky top-0 z-40 flex md:hidden h-14 items-center justify-between border-b border-black/5 bg-white/95 px-4 backdrop-blur dark:border-white/10 dark:bg-[#0b0f1a]/95">
        <button
          type="button"
          onClick={() => onNavigate(ROUTES.MESSAGES)}
          aria-label="Messages"
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-800 dark:bg-[#1e293b] dark:text-slate-100 cursor-pointer"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#ff0379]" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate(ROUTES.FEED)}
          className="text-lg font-extrabold tracking-tight text-black dark:text-white cursor-pointer"
        >
          INFLIQ
        </button>

        <div className="flex items-center gap-1.5">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} compact />
          <button
            type="button"
            onClick={() => onNavigate(ROUTES.NOTIFICATIONS)}
            aria-label="Notifications"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-800 dark:bg-[#1e293b] dark:text-slate-100 cursor-pointer"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#ff0379]" />
          </button>
        </div>
      </header>

      {/* ================= MAIN WORKSPACE BODY ================= */}
      <div className="mx-auto flex max-w-[1728px] items-start">
        {/* Left Navigation & Messages Rail (Desktop & Tablet) */}
        <aside className="sticky top-[74px] hidden md:flex h-[calc(100vh-74px)] w-[220px] lg:w-[290px] xl:w-[320px] shrink-0 flex-col justify-between border-r border-black/5 bg-white px-4 py-5 dark:border-white/10 dark:bg-[#0f172a]">
          <div className="flex min-h-0 flex-1 flex-col">
            <nav className="space-y-1" aria-label="Primary">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const active = route === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className={`flex w-full items-center gap-3.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition cursor-pointer ${
                      active
                        ? 'bg-[#f2eefd] font-semibold text-[#5f03ff] dark:bg-[#5f03ff]/20 dark:text-[#a78bfa]'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'
                    }`}
                  >
                    <NavIcon name={item.icon} active={active} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {showMessagesRail && !isVisionFull && (
              <>
                <div className="my-4 h-px bg-black/10 dark:bg-white/10" />
                <div className="mb-2 flex items-center justify-between px-1">
                  <h3 className="text-sm font-semibold text-black dark:text-white">Messages</h3>
                  <button
                    type="button"
                    onClick={() => onNavigate(ROUTES.MESSAGES)}
                    className="text-xs font-semibold text-[#5f03ff] hover:underline dark:text-[#a78bfa] cursor-pointer"
                  >
                    Open inbox
                  </button>
                </div>

                <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pr-1">
                  {chats.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        onOpenChatThread(c.id);
                        onNavigate(ROUTES.MESSAGES);
                      }}
                      className="flex w-full items-center justify-between gap-2 rounded-xl px-1.5 py-1.5 text-left transition hover:bg-slate-100 dark:hover:bg-white/5 cursor-pointer"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="relative shrink-0">
                          <img
                            src={c.avatar}
                            alt={c.name}
                            className="h-9 w-9 rounded-full object-cover"
                          />
                          {c.online && (
                            <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500 dark:border-[#0f172a]" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-black dark:text-slate-100">
                            {c.name}
                          </p>
                          <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                            {c.preview}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-[10px] italic text-slate-400">
                        {c.time}
                      </span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(ROUTES.MESSAGES)}
                  className="mt-3 inline-flex h-10 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-black/15 bg-white text-xs font-semibold text-black transition hover:border-[#5f03ff] hover:text-[#5f03ff] dark:border-white/15 dark:bg-[#111827] dark:text-slate-100 cursor-pointer"
                >
                  <MessageSquarePlus className="h-4 w-4" />
                  <span>New Chat</span>
                </button>
              </>
            )}
          </div>

          {isVisionFull && (
            <div className="pt-4 text-[11px] text-slate-400">
              <p>© 2026 INFLIQ</p>
              <p className="mt-1">Privacy · Terms · Help</p>
            </div>
          )}
        </aside>

        {/* Center Main Content */}
        <main className="min-w-0 flex-1 pb-24 md:pb-8">{children}</main>

        {/* Optional Desktop Right Rail */}
        {rightRail}
      </div>

      {/* ================= MOBILE BOTTOM GLASS TAB BAR ================= */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 flex md:hidden h-16 items-center justify-around border-t border-black/10 bg-white/85 px-2 backdrop-blur-lg dark:border-white/10 dark:bg-[#0f172a]/90"
      >
        {MOBILE_TAB_ITEMS.map((tab) => {
          const isCreate = tab.id === 'create';
          const active = route === tab.id;

          if (isCreate) {
            return (
              <button
                key={tab.id}
                type="button"
                onClick={onOpenCreate}
                aria-label="Create post"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#5f03ff] text-white shadow-md shadow-[#5f03ff]/30 cursor-pointer"
              >
                <Plus className="h-5 w-5" />
              </button>
            );
          }

          if (tab.icon === 'avatar') {
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(ROUTES.PROFILE)}
                aria-label="Profile"
                className={`h-8 w-8 overflow-hidden rounded-full ring-2 cursor-pointer ${
                  active ? 'ring-[#5f03ff]' : 'ring-transparent'
                }`}
              >
                <img
                  src={USER_PROFILE.avatar}
                  alt={USER_PROFILE.name}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          }

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              aria-label={tab.label}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl cursor-pointer ${
                active
                  ? 'bg-[#f2eefd] text-[#5f03ff] dark:bg-[#5f03ff]/25 dark:text-[#a78bfa]'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              <NavIcon name={tab.icon} active={active} />
            </button>
          );
        })}
      </nav>
    </div>
  );
}
