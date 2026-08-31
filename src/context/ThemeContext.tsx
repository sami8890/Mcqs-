import React, { createContext, useContext, useEffect, useState } from 'react';

export type AppTheme = 'emerald' | 'bw-dark' | 'bw-light';

interface ThemeContextType {
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  toggleTheme: () => void;
}

const THEME_STORAGE_KEY = 'sg_assessment_theme_v1';

const ThemeContext = createContext<ThemeContextType>({
  theme: 'emerald',
  setTheme: () => {},
  toggleTheme: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<AppTheme>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) as AppTheme;
      if (saved && ['emerald', 'bw-dark', 'bw-light'].includes(saved)) {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'emerald';
  });

  const setTheme = (newTheme: AppTheme) => {
    setThemeState(newTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    } catch {
      // ignore
    }
  };

  const toggleTheme = () => {
    if (theme === 'emerald') {
      setTheme('bw-dark');
    } else if (theme === 'bw-dark') {
      setTheme('bw-light');
    } else {
      setTheme('emerald');
    }
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-emerald', 'theme-bw-dark', 'theme-bw-light');
    root.classList.add(`theme-${theme}`);
    document.body.classList.remove('theme-emerald', 'theme-bw-dark', 'theme-bw-light');
    document.body.classList.add(`theme-${theme}`);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
