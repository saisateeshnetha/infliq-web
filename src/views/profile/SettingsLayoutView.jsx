import {
  ArrowLeft,
  User,
  KeyRound,
  Bell,
  Users,
  UserPlus,
  HelpCircle,
  LifeBuoy,
  Info,
  BadgeCheck,
  Settings,
  Languages,
  Accessibility,
  ChevronRight,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { ThemeToggle } from '../components/ThemeToggle';
import { SettingsPanels } from './SettingsPanels';

function SettingIcon({ name }) {
  const cls = 'h-4 w-4 shrink-0';
  switch (name) {
    case 'user':
      return <User className={cls} />;
    case 'key':
      return <KeyRound className={cls} />;
    case 'bell':
      return <Bell className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'user-plus':
      return <UserPlus className={cls} />;
    case 'help-circle':
      return <HelpCircle className={cls} />;
    case 'life-buoy':
      return <LifeBuoy className={cls} />;
    case 'info':
      return <Info className={cls} />;
    case 'badge-check':
      return <BadgeCheck className={cls} />;
    case 'settings':
      return <Settings className={cls} />;
    case 'languages':
      return <Languages className={cls} />;
    default:
      return <Accessibility className={cls} />;
  }
}

export function SettingsLayoutView({
  ctrl,
  isDark,
  onToggleTheme,
  onBackToApp,
}) {
  return (
    <div className="min-h-screen bg-white text-black dark:bg-[#0b0f1a] dark:text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-black/5 bg-white/95 px-5 backdrop-blur dark:border-white/10 dark:bg-[#0b0f1a]/95">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (ctrl.mobileSettingsDetailOpen) {
                ctrl.setMobileSettingsDetailOpen(false);
              } else {
                onBackToApp();
              }
            }}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 dark:bg-[#1e293b] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <BrandMark variant="header" isDark={isDark} />
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
          <img
            src={ctrl.userProfile.avatar}
            alt={ctrl.userProfile.name}
            className="h-9 w-9 rounded-full object-cover"
          />
        </div>
      </header>

      <div className="mx-auto flex max-w-[1440px]">
        {/* Left Settings Sidebar (Desktop always, Mobile when menu active) */}
        <aside
          className={`w-full md:w-[270px] shrink-0 border-r border-black/5 px-4 py-6 dark:border-white/10 ${
            ctrl.mobileSettingsDetailOpen ? 'hidden md:block' : 'block'
          }`}
        >
          <div className="space-y-6">
            {ctrl.settingsGroups.map((group) => (
              <div key={group.id}>
                <p className="mb-2 px-3 text-[11px] font-bold tracking-wide text-slate-400 uppercase">
                  {group.title}
                </p>
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const active = ctrl.settingsSection === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          ctrl.setSettingsSection(item.id);
                          ctrl.setMobileSettingsDetailOpen(true);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium transition cursor-pointer ${
                          active
                            ? 'bg-[#f2eefd] font-semibold text-[#5f03ff] dark:bg-[#5f03ff]/20 dark:text-[#a78bfa]'
                            : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <SettingIcon name={item.icon} />
                          <span>{item.label}</span>
                        </span>
                        <ChevronRight className="h-3.5 w-3.5 md:hidden text-slate-400" />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 px-3 text-[11px] text-slate-400">Version V.01</p>
        </aside>

        {/* Right Detail Panel */}
        <main
          className={`flex-1 px-5 py-8 md:px-12 ${
            ctrl.mobileSettingsDetailOpen ? 'block' : 'hidden md:block'
          }`}
        >
          <SettingsPanels ctrl={ctrl} isDark={isDark} onToggleTheme={onToggleTheme} />
        </main>
      </div>
    </div>
  );
}
