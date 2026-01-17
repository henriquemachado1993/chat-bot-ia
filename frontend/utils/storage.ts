const THEME_KEY = 'chatbot_theme';

export function saveThemeToStorage(theme: 'light' | 'dark'): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (e) {
    console.error('Erro ao salvar tema:', e);
  }
}

export function loadThemeFromStorage(): 'light' | 'dark' | null {
  if (typeof window === 'undefined') return null;
  
  try {
    const theme = localStorage.getItem(THEME_KEY);
    return theme === 'dark' ? 'dark' : theme === 'light' ? 'light' : null;
  } catch (e) {
    console.error('Erro ao carregar tema:', e);
    return null;
  }
}
