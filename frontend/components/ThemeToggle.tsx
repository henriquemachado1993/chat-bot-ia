'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme, isLoaded } = useTheme();

  if (!isLoaded) return null;

  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 active:scale-95"
      aria-label="Alternar tema"
      title={theme === 'light' ? 'Modo escuro' : 'Modo claro'}
    >
      {theme === 'light' ? (
        <Moon className="w-[18px] h-[18px] text-gray-600" strokeWidth={2} />
      ) : (
        <Sun className="w-[18px] h-[18px] text-yellow-400" strokeWidth={2} />
      )}
    </button>
  );
}
