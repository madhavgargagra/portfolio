import { useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';

/**
 * useTheme Hook
 * 
 * Manages light / dark mode by toggling the 'dark' class on document.documentElement.
 * Persists theme preference to localStorage.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // The current theme still works when browser storage is unavailable.
    }
  }, [theme]);

  function changeTheme(nextTheme, origin) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion && origin && typeof document.startViewTransition === 'function') {
      const x = origin.left + origin.width / 2;
      const y = origin.top + origin.height / 2;
      const farthestCorner = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
      document.startViewTransition(() => {
        const { style } = document.documentElement;
        style.setProperty('--folio-reveal-x', `${x}px`);
        style.setProperty('--folio-reveal-y', `${y}px`);
        style.setProperty('--folio-reveal-end', `${farthestCorner + 48}px`);
        // Capture the new theme after React updates the page and the switch together.
        flushSync(() => setTheme(nextTheme));
      });
      return;
    }

    document.documentElement.toggleAttribute('data-theme-fade', !reduceMotion);
    setTheme(nextTheme);
  }

  return { theme, setTheme: changeTheme, isDark: theme === 'dark' };
}
