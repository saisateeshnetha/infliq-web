import { Grid3X3, Play, Bookmark, Heart, Tag, Menu, Bell } from 'lucide-react';

export function ProfileView({
  profileCtrl,
  onEditProfile,
  onOpenSettingsMenu,
  onOpenNotifications,
}) {
  const { userProfile, profileTab, setProfileTab } = profileCtrl;

  const tabs = [
    { id: 'posts', icon: Grid3X3, label: 'Posts' },
    { id: 'shorts', icon: Play, label: 'Shorts' },
    { id: 'saved', icon: Bookmark, label: 'Saved' },
    { id: 'liked', icon: Heart, label: 'Liked' },
    { id: 'tagged', icon: Tag, label: 'Tagged' },
  ];

  return (
    <div className="mx-auto w-full max-w-[920px] px-4 py-5 sm:px-6">
      {/* Top Profile Bar */}
      <div className="mb-5 flex items-center justify-between">
        <button
          type="button"
          onClick={onOpenNotifications}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-black/10 dark:border-white/15 dark:bg-[#111827] cursor-pointer"
        >
          <Bell className="h-4 w-4" />
        </button>

        <h1 className="text-base font-bold text-black dark:text-white">{userProfile.name}</h1>

        <button
          type="button"
          onClick={onOpenSettingsMenu}
          aria-label="Open Settings"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-black/10 dark:border-white/15 dark:bg-[#111827] cursor-pointer"
        >
          <Menu className="h-4 w-4" />
        </button>
      </div>

      {/* Header Card */}
      <section className="rounded-3xl border border-black/5 bg-white p-6 shadow-xs dark:border-white/10 dark:bg-[#111827]">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div
            className="mx-auto sm:mx-0 h-24 w-24 shrink-0 rounded-full p-[3px]"
            style={{
              backgroundImage: 'linear-gradient(135deg, #5f03ff, #3b82f6, #a3e635)',
            }}
          >
            <img
              src={userProfile.avatar}
              alt={userProfile.name}
              className="h-full w-full rounded-full border-2 border-white object-cover dark:border-[#111827]"
            />
          </div>

          <div className="grid flex-1 grid-cols-4 gap-2 text-center">
            <div>
              <p className="text-lg sm:text-xl font-bold text-black dark:text-white">
                {userProfile.stats.following}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Following</p>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-bold text-black dark:text-white">
                {userProfile.stats.followers}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Followers</p>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-bold text-black dark:text-white">
                {userProfile.stats.posts}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Posts</p>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-bold text-black dark:text-white">
                {userProfile.stats.shorts}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Shorts</p>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-1.5">
          <h2 className="text-base font-bold text-black dark:text-white">
            {userProfile.headline}
          </h2>
          <p className="whitespace-pre-line text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {userProfile.bio}
          </p>
          <p className="text-xs font-medium text-[#5f03ff] dark:text-[#a78bfa]">
            {userProfile.email}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onEditProfile}
            className="h-11 rounded-full bg-slate-100 text-xs font-semibold text-black hover:bg-slate-200 dark:bg-[#1e293b] dark:text-white cursor-pointer"
          >
            Edit Profile
          </button>
          <button
            type="button"
            onClick={onOpenSettingsMenu}
            className="h-11 rounded-full bg-[#1f242f] text-xs font-semibold text-white hover:bg-black dark:bg-[#5f03ff] cursor-pointer"
          >
            Contact
          </button>
        </div>
      </section>

      {/* 5 Profile Content Tabs */}
      <div className="mt-6 flex items-center justify-around border-b border-black/10 dark:border-white/10">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = profileTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setProfileTab(t.id)}
              aria-label={t.label}
              className={`relative pb-3 px-4 transition cursor-pointer ${
                active
                  ? 'text-[#5f03ff] dark:text-[#a78bfa]'
                  : 'text-slate-500 hover:text-black dark:text-slate-400'
              }`}
            >
              <Icon className="h-5 w-5" />
              {active && (
                <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-[#5f03ff] dark:bg-[#a78bfa]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Masonry / Grid Gallery */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
        {userProfile.gallery.map((img, i) => (
          <div
            key={i}
            className={`overflow-hidden rounded-2xl bg-slate-200 dark:bg-[#111827] ${
              i === 1 ? 'row-span-2' : 'aspect-square'
            }`}
          >
            <img src={img} alt="" className="h-full w-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
