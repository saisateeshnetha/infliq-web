import { useState, useEffect, useCallback } from 'react';
import { THEMES, loadSavedTheme, saveTheme } from '../models/ThemeModel';

export function useThemeController() {
  const [theme, setTheme] = useState(() => loadSavedTheme());

  useEffect(() => {
    const root = document.documentElement;
    if (theme === THEMES.DARK) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK));
  }, []);

  const isDark = theme === THEMES.DARK;

  return { theme, isDark, setTheme, toggleTheme };
}
