export const THEME_STORAGE_KEY = 'infliq_theme_mode';

export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
};

export function loadSavedTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === THEMES.DARK ? THEMES.DARK : THEMES.LIGHT;
  } catch {
    return THEMES.LIGHT;
  }
}

export function saveTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage issues
  }
}
