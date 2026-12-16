import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import heroFriends from '../../assets/hero-friends.png';
import iconMail from '../../assets/icon-mail.svg';
import iconKey from '../../assets/icon-key.svg';
import { BRAND_CONTENT, FOOTER_LINKS } from '../../models/AuthModel';
import { BrandMark } from '../components/BrandMark';
import { ThemeToggle } from '../components/ThemeToggle';

export function LoginView({
  auth,
  isDark,
  onToggleTheme,
  onForgotPassword,
  onSignUp,
  onFooterNavigate,
}) {
  const [localError, setLocalError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!auth.identifier.trim() || !auth.password.trim()) {
      setLocalError('Please enter your email/username and password.');
      return;
    }
    setLocalError('');
    auth.handleLoginSubmit(e);
  };

  return (
    <div className="min-h-screen bg-white text-black transition-colors dark:bg-[#0b0f1a] dark:text-slate-100">
      {/* Floating Theme Toggle on Login */}
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>

      {/* ================= DESKTOP & TABLET VIEW (md+) ================= */}
      <main className="hidden md:grid min-h-screen grid-cols-1 lg:grid-cols-[1.28fr_1px_0.95fr] items-stretch">
        {/* Top soft wash */}
        <div className="pointer-events-none fixed inset-x-0 top-0 h-48 bg-gradient-to-b from-slate-100/80 to-transparent dark:from-white/[0.03]" />

        {/* Left Brand Hero */}
        <section className="relative z-10 flex flex-col justify-between gap-5 p-8 lg:p-11">
          <div className="relative flex min-h-[520px] flex-1 items-center overflow-hidden rounded-[26px] p-10 xl:p-16">
            <img
              src={heroFriends}
              alt="Friends smiling together"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 mix-blend-multiply"
              style={{
                backgroundImage:
                  'linear-gradient(146deg, rgb(0, 20, 135) 6%, rgb(112, 64, 189) 113%)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#09073b]/35 to-transparent" />

            <h1 className="relative z-10 max-w-[520px] text-4xl xl:text-[58px] leading-[1.13] font-light tracking-tight text-white drop-shadow">
              {BRAND_CONTENT.taglinePrefix}
              <span className="font-medium">{BRAND_CONTENT.taglineHighlightPrimary}</span>{' '}
              <strong className="font-bold">{BRAND_CONTENT.taglineHighlightSecondary}</strong>
              {BRAND_CONTENT.taglineSuffix}
            </h1>
          </div>

          <footer className="flex flex-col items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => onFooterNavigate(link)}
                  className="hover:text-[#5f03ff] dark:hover:text-[#a78bfa] cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </nav>
            <p>{BRAND_CONTENT.copyright}</p>
          </footer>
        </section>

        {/* Vertical Dashed Divider */}
        <div className="my-12 hidden lg:block border-l border-dashed border-slate-300 dark:border-slate-700" />

        {/* Right Sign In Column */}
        <section className="relative z-10 flex items-center justify-center px-8 py-12">
          <div className="w-full max-w-[413px]">
            <div className="mb-8">
              <BrandMark variant="login-badge" isDark={isDark} />
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              <label className="block rounded-[10px] border border-slate-300 bg-[#fcfcfc] px-4 py-2 focus-within:border-[#6d26f3] focus-within:ring-3 focus-within:ring-[#c7d2ff] dark:border-slate-700 dark:bg-[#111827] dark:focus-within:ring-[#5f03ff]/30">
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  Username / Email / Mobile
                </span>
                <input
                  type="text"
                  value={auth.identifier}
                  onChange={(e) => auth.setIdentifier(e.target.value)}
                  placeholder="Michel.jordan@mail.com"
                  className="mt-0.5 w-full bg-transparent text-[15px] font-medium text-black outline-none placeholder:text-slate-400 dark:text-white"
                />
              </label>

              <label className="block rounded-[10px] border border-[#6d26f3] bg-[#fcfcfc] px-4 py-2 ring-3 ring-[#c7d2ff]/60 dark:border-[#7c3aed] dark:bg-[#111827] dark:ring-[#5f03ff]/25">
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  Password
                </span>
                <div className="mt-0.5 flex items-center gap-2">
                  <input
                    type={auth.showPassword ? 'text' : 'password'}
                    value={auth.password}
                    onChange={(e) => auth.setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full bg-transparent text-[15px] font-medium text-black outline-none placeholder:text-slate-400 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={auth.toggleShowPassword}
                    className="text-slate-500 hover:text-[#5f03ff] dark:text-slate-400 cursor-pointer"
                    aria-label={auth.showPassword ? 'Hide password' : 'Show password'}
                  >
                    {auth.showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </label>

              {localError && <p className="text-xs font-medium text-rose-600">{localError}</p>}

              <button
                type="button"
                onClick={onForgotPassword}
                className="text-sm font-bold text-[#6d26f3] hover:underline dark:text-[#a78bfa] cursor-pointer"
              >
                Forgot password?
              </button>

              <div className="flex items-center justify-between py-1.5">
                <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  Remember sign in details
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={auth.rememberMe}
                  onClick={auth.toggleRememberMe}
                  className={`relative h-8 w-14 rounded-full p-1 transition cursor-pointer ${
                    auth.rememberMe ? 'bg-[#5f03ff]' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`block h-6 w-6 rounded-full bg-white shadow transition-transform ${
                      auth.rememberMe ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <button
                type="submit"
                className="h-[51px] w-full rounded-[10px] font-semibold text-white shadow-md shadow-[#5f03ff]/25 transition hover:opacity-95 cursor-pointer"
                style={{
                  backgroundImage:
                    'linear-gradient(90deg, rgb(109, 38, 243) 0%, rgb(60, 0, 174) 120%)',
                }}
              >
                Sign in
              </button>

              <div className="flex items-center gap-3 py-1 text-xs font-bold text-slate-400">
                <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
                <span>OR</span>
                <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
              </div>

              <p className="text-center text-sm font-medium text-slate-500 dark:text-slate-400">
                Don’t have an account?{' '}
                <button
                  type="button"
                  onClick={onSignUp}
                  className="font-bold text-[#6d26f3] hover:underline dark:text-[#a78bfa] cursor-pointer"
                >
                  Sign up
                </button>
              </p>
            </form>
          </div>
        </section>
      </main>

      {/* ================= MOBILE VIEW (< md) ================= */}
      <main className="relative flex md:hidden min-h-screen flex-col justify-between overflow-hidden bg-[#140d5c]">
        <img
          src={heroFriends}
          alt="Friends smiling together"
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
        <div
          className="absolute inset-0 mix-blend-multiply"
          style={{
            backgroundImage:
              'linear-gradient(146deg, rgb(0, 20, 135) 6%, rgb(112, 64, 189) 113%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/45" />

        <header className="relative z-10 space-y-5 px-5 pt-20 pb-6">
          <BrandMark variant="mobile-hero" isDark />
          <h1 className="text-[36px] leading-[1.16] font-normal text-white drop-shadow">
            {BRAND_CONTENT.taglinePrefix}
            <strong className="font-bold">
              {BRAND_CONTENT.taglineHighlightPrimary} {BRAND_CONTENT.taglineHighlightSecondary}
            </strong>
            {BRAND_CONTENT.taglineSuffix}
          </h1>
        </header>

        <section className="relative z-10 px-4 pb-5">
          <div className="rounded-[32px] bg-white p-7 shadow-2xl dark:border dark:border-white/15 dark:bg-[#0f172a]">
            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              <label className="flex h-[54px] items-center gap-2.5 rounded-[15px] border border-slate-300 bg-white px-3.5 shadow-xs focus-within:border-[#5f03ff] dark:border-slate-700 dark:bg-[#111827]">
                <img src={iconMail} alt="" className="h-5 w-5 shrink-0 opacity-75 dark:invert" />
                <input
                  type="text"
                  value={auth.identifier}
                  onChange={(e) => auth.setIdentifier(e.target.value)}
                  placeholder="olivia@email.com"
                  className="w-full bg-transparent text-base text-black outline-none placeholder:text-slate-500 dark:text-white"
                />
              </label>

              <label className="flex h-[54px] items-center gap-2.5 rounded-[15px] border border-slate-300 bg-white px-3.5 shadow-xs focus-within:border-[#5f03ff] dark:border-slate-700 dark:bg-[#111827]">
                <img src={iconKey} alt="" className="h-5 w-5 shrink-0 opacity-75 dark:invert" />
                <input
                  type={auth.showPassword ? 'text' : 'password'}
                  value={auth.password}
                  onChange={(e) => auth.setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-transparent text-base text-black outline-none placeholder:text-slate-500 dark:text-white"
                />
                <button
                  type="button"
                  onClick={auth.toggleShowPassword}
                  className="text-xs font-semibold text-slate-500 dark:text-slate-400 cursor-pointer"
                >
                  {auth.showPassword ? 'Hide' : 'Show'}
                </button>
              </label>

              {localError && <p className="text-xs font-medium text-rose-500">{localError}</p>}

              <button
                type="submit"
                className="h-[54px] w-full rounded-[10px] bg-[#5f03ff] text-base font-medium text-white shadow-md shadow-[#5f03ff]/30 hover:bg-[#4900cc] cursor-pointer"
              >
                Login
              </button>
            </form>

            <div className="mt-4 flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={onForgotPassword}
                className="font-semibold text-[#5f03ff] dark:text-[#a78bfa] cursor-pointer"
              >
                Forgot password?
              </button>
              <button
                type="button"
                onClick={onSignUp}
                className="font-medium text-black underline underline-offset-4 dark:text-white cursor-pointer"
              >
                Create a New Account
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
