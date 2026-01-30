import React, { createContext, useState, useEffect } from 'react';
import {
  initializeTheme,
  saveTheme,
  applyTheme,
  getNextTheme,
} from '@utils/theme';
import { themes } from './themes';

interface ThemeContextType {
  currentTheme: string;
  themeName: string;
  toggleTheme: () => void;
  setTheme: (themeName: string) => void;
  availableThemes: string[];
}

// Create the context
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = React.useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('light');

  // Initialize theme on mount
  useEffect(() => {
    const theme = initializeTheme();
    setCurrentTheme(theme);
  }, []);

  // Toggle to next theme in the cycle
  const toggleTheme = () => {
    const nextTheme = getNextTheme(currentTheme);
    setCurrentTheme(nextTheme);
    saveTheme(nextTheme);
    applyTheme(nextTheme);
  };

  // Set a specific theme
  const setTheme = (themeName: string) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
      saveTheme(themeName);
      applyTheme(themeName);
    }
  };

  const themeData = themes[currentTheme];

  return (
    <ThemeContext.Provider
      value={{
        currentTheme,
        themeName: themeData?.name || 'Light',
        toggleTheme,
        setTheme,
        availableThemes: Object.keys(themes),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
