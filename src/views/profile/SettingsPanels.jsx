import { Mail, KeyRound, ChevronRight, BadgeCheck, Check, Info } from 'lucide-react';

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`h-7 w-12 shrink-0 rounded-full p-0.5 transition cursor-pointer ${
        checked ? 'bg-[#5f03ff]' : 'bg-slate-300 dark:bg-slate-700'
      }`}
    >
      <span
        className={`block h-6 w-6 rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-5' : ''
        }`}
      />
    </button>
  );
}

function ToggleRow({ title, subtitle, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-black/10 py-4 dark:border-white/10">
      <div>
        <p className="text-sm font-medium text-black dark:text-white">{title}</p>
        <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}

export function SettingsPanels({ ctrl, isDark, onToggleTheme }) {
  const {
    settingsSection,
    personalForm,
    setPersonalForm,
    userProfile,
    savedNotice,
    showSaved,
    toggles,
    toggleSetting,
    languages,
    selectedLanguage,
    setSelectedLanguage,
    followingList,
    toggleFollowAccount,
  } = ctrl;

  return (
    <div className="max-w-[780px] space-y-6">
      {savedNotice && (
        <div className="rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
          {savedNotice}
        </div>
      )}

      {/* 1. Personal Information */}
      {settingsSection === 'personal-info' && (
        <div className="space-y-6">
          <div className="border-b border-black/10 pb-4 dark:border-white/10">
            <h1 className="text-2xl font-bold text-black dark:text-white">Personal Information</h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Manage your profile and keep your personal details up to date.
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 border-b border-black/10 pb-5 dark:border-white/10">
            <div className="flex items-center gap-4">
              <img
                src={userProfile.avatar}
                alt={userProfile.name}
                className="h-14 w-14 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-black dark:text-white">Profile photo</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  JPG or PNG. Maximum size 5 MB.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => showSaved('Profile photo picker ready')}
              className="rounded-full border border-black/15 px-5 py-2 text-xs font-semibold text-black hover:border-[#5f03ff] dark:border-white/15 dark:text-white cursor-pointer"
            >
              Change photo
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Name', key: 'name', placeholder: 'Enter your full name' },
              { label: 'Username', key: 'username', placeholder: 'Choose a username' },
              { label: 'Email', key: 'email', placeholder: 'Enter your email address', icon: Mail },
              { label: 'Phone', key: 'phone', placeholder: 'Enter your phone number' },
              { label: 'Location', key: 'location', placeholder: 'Add your city and country' },
            ].map((field) => (
              <label key={field.key} className="block">
                <span className="text-xs font-semibold text-black dark:text-white">
                  {field.label}
                </span>
                <div className="mt-1.5 flex h-11 items-center gap-2 rounded-[15px] border border-black/15 px-3.5 dark:border-white/15 dark:bg-[#111827]">
                  {field.icon && <field.icon className="h-4 w-4 text-slate-400" />}
                  <input
                    type="text"
                    value={personalForm[field.key]}
                    onChange={(e) =>
                      setPersonalForm((p) => ({ ...p, [field.key]: e.target.value }))
                    }
                    placeholder={field.placeholder}
                    className="w-full bg-transparent text-xs outline-none"
                  />
                </div>
              </label>
            ))}
          </div>

          <label className="block">
            <div className="flex justify-between">
              <span className="text-xs font-semibold text-black dark:text-white">Bio</span>
              <span className="text-[11px] text-slate-400">{personalForm.bio.length}/120</span>
            </div>
            <textarea
              rows={3}
              maxLength={120}
              value={personalForm.bio}
              onChange={(e) => setPersonalForm((p) => ({ ...p, bio: e.target.value }))}
              className="mt-1.5 w-full rounded-[15px] border border-black/15 bg-transparent p-3.5 text-xs outline-none dark:border-white/15 dark:bg-[#111827]"
            />
          </label>

          <div className="flex justify-end gap-3 border-t border-black/10 pt-4 dark:border-white/10">
            <button
              type="button"
              className="h-10 rounded-full border border-black/15 px-6 text-xs font-semibold dark:border-white/15 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => showSaved('Personal information updated')}
              className="h-10 rounded-full bg-[#5f03ff] px-6 text-xs font-semibold text-white hover:bg-[#4900cc] cursor-pointer"
            >
              Save changes
            </button>
          </div>
        </div>
      )}

      {/* 2. Password & Security */}
      {settingsSection === 'password-security' && (
        <div className="space-y-6">
          <div className="border-b border-black/10 pb-4 dark:border-white/10">
            <h1 className="text-2xl font-bold text-black dark:text-white">Password & Security</h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Keep your account safe and control where you’re logged in.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-black dark:text-white">Change password</h2>
              {['Enter current password', 'Create a new password', 'Re-enter new password'].map(
                (ph) => (
                  <div
                    key={ph}
                    className="flex h-11 items-center gap-2.5 rounded-[15px] border border-black/15 px-3.5 dark:border-white/15 dark:bg-[#1e293b]"
                  >
                    <KeyRound className="h-4 w-4 text-slate-400" />
                    <input
                      type="password"
                      placeholder={ph}
                      className="w-full bg-transparent text-xs outline-none"
                    />
                  </div>
                )
              )}
              <p className="text-[11px] text-slate-400">
                Use at least 8 characters, including letters and numbers.
              </p>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => showSaved('Password updated successfully')}
                  className="h-10 rounded-xl bg-[#5f03ff] px-5 text-xs font-semibold text-white cursor-pointer"
                >
                  Update password
                </button>
                <span className="text-xs font-medium text-[#5f03ff] dark:text-[#a78bfa]">
                  Forgot your password?
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-sm font-bold text-black dark:text-white">Extra protection</h2>
              <ToggleRow
                title="Two-factor authentication"
                subtitle="Add a second step when you log in."
                checked={toggles.twoFactor}
                onChange={() => toggleSetting('twoFactor')}
              />
              <ToggleRow
                title="Login alerts"
                subtitle="Get notified about unfamiliar logins."
                checked={toggles.loginAlerts}
                onChange={() => toggleSetting('loginAlerts')}
              />
              <div className="pt-3">
                <p className="text-sm font-medium text-black dark:text-white">Recovery options</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Keep your email and phone number up to date.
                </p>
                <button
                  type="button"
                  onClick={() => showSaved('Recovery options verified')}
                  className="mt-3 rounded-full border border-black/15 px-5 py-2 text-xs font-semibold dark:border-white/15 dark:bg-[#1e293b] cursor-pointer"
                >
                  Review details
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-black/10 pt-4 dark:border-white/10">
            <h2 className="text-sm font-bold text-black dark:text-white">Where you’re logged in</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Review devices with access to your account.
            </p>
            <div className="mt-3 flex items-center justify-between rounded-2xl border border-black/10 bg-white px-4 py-3 dark:border-white/10 dark:bg-[#111827]">
              <div>
                <p className="text-xs font-semibold text-black dark:text-white">This browser</p>
                <p className="text-[11px] text-slate-400">Current session · Active now</p>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </div>
          </div>
        </div>
      )}

      {/* 3. Notification Preferences */}
      {settingsSection === 'notifications-pref' && (
        <div className="space-y-4">
          <div className="border-b border-black/10 pb-4 dark:border-white/10">
            <h1 className="text-2xl font-bold text-black dark:text-white">
              Notification Preferences
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Choose what you hear about and how we reach you.
            </p>
          </div>
          <ToggleRow
            title="Pause all notifications"
            subtitle="Temporarily stop push notifications. Your other settings stay the same."
            checked={toggles.pauseAllNotifs}
            onChange={() => toggleSetting('pauseAllNotifs')}
          />
          <h2 className="pt-2 text-sm font-bold text-black dark:text-white">Push notifications</h2>
          <ToggleRow
            title="Likes and comments"
            subtitle="Activity on your posts, replies and mentions."
            checked={toggles.pushLikesComments}
            onChange={() => toggleSetting('pushLikesComments')}
          />
          <ToggleRow
            title="Messages and calls"
            subtitle="Direct messages, requests and incoming calls."
            checked={toggles.pushMessagesCalls}
            onChange={() => toggleSetting('pushMessagesCalls')}
          />
          <ToggleRow
            title="Followers and follow requests"
            subtitle="New followers and requests to connect."
            checked={toggles.pushFollowers}
            onChange={() => toggleSetting('pushFollowers')}
          />
          <ToggleRow
            title="Live and video"
            subtitle="Live broadcasts and new videos from people you follow."
            checked={toggles.pushLiveVideo}
            onChange={() => toggleSetting('pushLiveVideo')}
          />
          <ToggleRow
            title="Recommendations"
            subtitle="Suggested accounts, posts and community highlights."
            checked={toggles.pushRecommendations}
            onChange={() => toggleSetting('pushRecommendations')}
          />
          <ToggleRow
            title="Email notifications"
            subtitle="Account updates, security notices and product news."
            checked={toggles.emailNotifications}
            onChange={() => toggleSetting('emailNotifications')}
          />
        </div>
      )}

      {/* 4. Friends & Social */}
      {settingsSection === 'friends-social' && (
        <div className="space-y-4">
          <div className="border-b border-black/10 pb-4 dark:border-white/10">
            <h1 className="text-2xl font-bold text-black dark:text-white">Friends & Social</h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Decide who can see your activity and connect with you.
            </p>
          </div>
          <ToggleRow
            title="Private account"
            subtitle="Only approved followers can see your posts and stories."
            checked={toggles.privateAccount}
            onChange={() => toggleSetting('privateAccount')}
          />
          <ToggleRow
            title="Show activity status"
            subtitle="People you follow can see when you’re active."
            checked={toggles.showActivityStatus}
            onChange={() => toggleSetting('showActivityStatus')}
          />
          <ToggleRow
            title="Connect contacts"
            subtitle="Find people you know by syncing your contacts."
            checked={toggles.connectContacts}
            onChange={() => toggleSetting('connectContacts')}
          />
        </div>
      )}

      {/* 5. Following List */}
      {settingsSection === 'following-list' && (
        <div className="space-y-4">
          <div className="border-b border-black/10 pb-4 dark:border-white/10">
            <h1 className="text-2xl font-bold text-black dark:text-white">Following List</h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Manage the people you follow and shape what appears in your feed.
            </p>
          </div>
          <p className="text-xs font-bold text-slate-500">All following · {followingList.length}</p>
          <div className="divide-y divide-black/10 dark:divide-white/10">
            {followingList.map((acc) => (
              <div key={acc.id} className="flex items-center justify-between py-3.5">
                <div className="flex items-center gap-3">
                  <img src={acc.avatar} alt={acc.name} className="h-11 w-11 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold text-black dark:text-white">{acc.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {acc.handle} · {acc.bio}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFollowAccount(acc.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                    acc.following
                      ? 'border border-black/15 text-black dark:border-white/15 dark:text-white'
                      : 'bg-[#5f03ff] text-white'
                  }`}
                >
                  {acc.following ? 'Following' : 'Follow'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. FAQ */}
      {settingsSection === 'faq' && (
        <div className="space-y-5">
          <div className="border-b border-black/10 pb-4 dark:border-white/10">
            <h1 className="text-2xl font-bold text-black dark:text-white">
              Frequently asked questions
            </h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Quick answers to common questions about your INFLIQ account.
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#111827]">
            <p className="text-sm font-bold text-black dark:text-white">
              How do I make my account private?
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Go to Friends & Social and turn on Private account. Only followers you approve will be
              able to see your posts and stories. Your current followers won’t be removed.
            </p>
          </div>
        </div>
      )}

      {/* 7. Help */}
      {settingsSection === 'help' && (
        <div className="space-y-4">
          <div className="border-b border-black/10 pb-4 dark:border-white/10">
            <h1 className="text-2xl font-bold text-black dark:text-white">Help</h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Find answers, get support and tell us when something isn’t working.
            </p>
          </div>
          {[
            { title: 'Account access', desc: 'Login issues, password recovery and keeping your account secure.' },
            { title: 'Privacy and safety', desc: 'Control your audience, report content and manage interactions.' },
            { title: 'Using INFLIQ', desc: 'Learn about posts, messages, profiles and community features.' },
            { title: 'Your information', desc: 'Understand your data, permissions and account preferences.' },
          ].map((topic) => (
            <div
              key={topic.title}
              className="flex items-center justify-between rounded-2xl border border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#111827]"
            >
              <div>
                <p className="text-sm font-bold text-black dark:text-white">{topic.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{topic.desc}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </div>
          ))}
        </div>
      )}

      {/* 8. About */}
      {settingsSection === 'about' && (
        <div className="space-y-5">
          <div className="border-b border-black/10 pb-4 dark:border-white/10">
            <h1 className="text-2xl font-bold text-black dark:text-white">About INFLIQ</h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Learn about our community and the policies that help keep it safe.
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-[#111827]">
            <Info className="h-6 w-6 text-[#5f03ff]" />
            <h2 className="mt-3 text-base font-bold text-black dark:text-white">
              A place to connect and create.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Share what inspires you, discover new perspectives and connect with the communities
              that matter to you. INFLIQ for web · Version 1.0.
            </p>
          </div>
        </div>
      )}

      {/* 9. Verified */}
      {settingsSection === 'verified' && (
        <div className="space-y-6">
          <div className="border-b border-black/10 pb-4 dark:border-white/10">
            <h1 className="text-2xl font-bold text-black dark:text-white">Verified</h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Help your community recognise your authentic account.
            </p>
          </div>
          <div className="flex items-center gap-4 rounded-2xl bg-[#f2eefd] p-5 dark:bg-[#5f03ff]/20">
            <BadgeCheck className="h-11 w-11 shrink-0 fill-sky-500 text-white" />
            <div>
              <p className="text-sm font-bold text-black dark:text-white">Stand out as yourself.</p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                A verified badge helps people identify the real account behind a creator, public
                figure or brand.
              </p>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { num: '01', title: 'Complete your profile', desc: 'Use a clear profile photo, your name and an up-to-date bio.' },
              { num: '02', title: 'Keep your account secure', desc: 'Turn on two-factor authentication and confirm your contact details.' },
              { num: '03', title: 'Confirm your identity', desc: 'Be ready to provide identification that matches your account.' },
            ].map((s) => (
              <div
                key={s.num}
                className="flex items-start gap-4 border-b border-black/10 py-3 dark:border-white/10"
              >
                <span className="text-sm font-bold text-[#5f03ff] dark:text-[#a78bfa]">{s.num}</span>
                <div>
                  <p className="text-sm font-semibold text-black dark:text-white">{s.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => showSaved('Verification request submitted')}
              className="h-10 rounded-full bg-[#5f03ff] px-6 text-xs font-semibold text-white cursor-pointer"
            >
              Request verification
            </button>
          </div>
        </div>
      )}

      {/* 10. Tools */}
      {settingsSection === 'tools' && (
        <div className="space-y-4">
          <div className="border-b border-black/10 pb-4 dark:border-white/10">
            <h1 className="text-2xl font-bold text-black dark:text-white">Tools</h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Manage your activity, information and connected experiences.
            </p>
          </div>
          {[
            { title: 'Your activity', desc: 'Review posts, comments, likes and time spent on INFLIQ' },
            { title: 'Saved and archived content', desc: 'Revisit saved posts and manage content in your archive' },
            { title: 'Download your information', desc: 'Request a copy of the information linked to your account' },
            { title: 'Apps and websites', desc: 'Review third-party services connected to your account' },
            { title: 'Account type and creator tools', desc: 'Explore professional settings and manage your account type' },
          ].map((t) => (
            <div
              key={t.title}
              className="flex items-center justify-between border-b border-black/10 py-3.5 dark:border-white/10"
            >
              <div>
                <p className="text-sm font-medium text-black dark:text-white">{t.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{t.desc}</p>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </div>
          ))}
          <div className="pt-3">
            <p className="text-sm font-bold text-rose-600">Deactivation or deletion</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Temporarily deactivate your account or permanently delete it
            </p>
          </div>
        </div>
      )}

      {/* 11. Language */}
      {settingsSection === 'language' && (
        <div className="space-y-4">
          <div className="border-b border-black/10 pb-4 dark:border-white/10">
            <h1 className="text-2xl font-bold text-black dark:text-white">Language</h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Choose the language used for menus, buttons and notifications.
            </p>
          </div>
          <div className="divide-y divide-black/10 rounded-2xl border border-black/10 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-[#111827]">
            {languages.map((lang) => {
              const selected = selectedLanguage === lang.id;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => setSelectedLanguage(lang.id)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-medium text-black dark:text-white">{lang.primary}</p>
                    <p className="text-xs text-slate-400">{lang.secondary}</p>
                  </div>
                  {selected && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#f2eefd] px-2.5 py-1 text-xs font-semibold text-[#5f03ff] dark:bg-[#5f03ff]/25 dark:text-[#a78bfa]">
                      <Check className="h-3.5 w-3.5" /> Selected
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 12. Accessibility */}
      {settingsSection === 'accessibility' && (
        <div className="space-y-4">
          <div className="border-b border-black/10 pb-4 dark:border-white/10">
            <h1 className="text-2xl font-bold text-black dark:text-white">Accessibility</h1>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Make INFLIQ more comfortable to see, hear and navigate.
            </p>
          </div>
          <ToggleRow
            title="Dark theme"
            subtitle="Switch between Light (white) and Dark appearance across all screens."
            checked={isDark}
            onChange={onToggleTheme}
          />
          <ToggleRow
            title="Increase contrast"
            subtitle="Use stronger contrast for text, controls and interface elements."
            checked={toggles.increaseContrast}
            onChange={() => toggleSetting('increaseContrast')}
          />
          <ToggleRow
            title="Reduce motion"
            subtitle="Limit animations and transitions throughout the app."
            checked={toggles.reduceMotion}
            onChange={() => toggleSetting('reduceMotion')}
          />
          <ToggleRow
            title="Autoplay videos"
            subtitle="Automatically play videos as you scroll."
            checked={toggles.autoplayVideos}
            onChange={() => toggleSetting('autoplayVideos')}
          />
          <ToggleRow
            title="Show captions"
            subtitle="Display available captions when watching videos."
            checked={toggles.showCaptions}
            onChange={() => toggleSetting('showCaptions')}
          />
          <ToggleRow
            title="Image descriptions"
            subtitle="Read available image descriptions with assistive technology."
            checked={toggles.imageDescriptions}
            onChange={() => toggleSetting('imageDescriptions')}
          />
        </div>
      )}
    </div>
  );
}
