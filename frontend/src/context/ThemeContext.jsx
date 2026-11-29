import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('edupulse-theme');
    const isExplicit = localStorage.getItem('edupulse-theme-explicit');
    if (saved === 'dark' || saved === 'premium') return saved;
    if (saved === 'light' && isExplicit) return 'light';
    // Default to premium theme on startup
    return 'premium';
  });

  const handleSetTheme = (newTheme) => {
    localStorage.setItem('edupulse-theme-explicit', 'true');
    setTheme(newTheme);
  };

  const toggleTheme = () => {
    localStorage.setItem('edupulse-theme-explicit', 'true');
    setTheme((prev) => {
      if (prev === 'premium') return 'dark';
      if (prev === 'dark') return 'light';
      return 'premium';
    });
  };

  const cycleTheme = toggleTheme;

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    root.classList.remove('dark', 'premium');
    if (body) body.classList.remove('dark', 'premium');

    if (theme === 'dark') {
      root.classList.add('dark');
      if (body) body.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else if (theme === 'premium') {
      root.classList.add('premium');
      if (body) body.classList.add('premium');
      root.style.colorScheme = 'light';
    } else {
      root.style.colorScheme = 'light';
    }

    localStorage.setItem('edupulse-theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme: theme, toggleTheme, cycleTheme, setTheme: handleSetTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
