'use client';

import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

import { HiSun, HiMoon } from 'react-icons/hi2';

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();

  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label="Toggle theme"
      disabled={!mounted}
      className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
    >
      {mounted ? (
        isDark ? (
          <HiSun className="h-5 w-5" />
        ) : (
          <HiMoon className="h-5 w-5" />
        )
      ) : (
        <div className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
