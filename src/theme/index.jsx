import React, { createContext, useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import {
  initializeTheme,
  saveTheme,
  applyTheme,
  getNextTheme,
} from '@utils/theme';
import { themes } from './themes';

// Create the context
const ThemeContext = createContext();

export const useTheme = () => React.useContext(ThemeContext);

const ThemeProvider = ({ children }) => {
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
  const setTheme = (themeName) => {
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

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ThemeProvider;
