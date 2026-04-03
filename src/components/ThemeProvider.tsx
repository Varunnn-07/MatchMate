'use client';

import { useEffect } from 'react';
import { useStore } from '@/lib/store';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { setTheme } = useStore();

  useEffect(() => {
    // Read from localStorage on mount
    try {
      const saved = localStorage.getItem('matematch-theme') as 'light' | 'dark' | null;
      if (saved) {
        setTheme(saved);
      } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setTheme(prefersDark ? 'dark' : 'light');
      }
    } catch {
      setTheme('light');
    }
  }, [setTheme]);

  return <>{children}</>;
}
