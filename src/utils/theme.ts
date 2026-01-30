/**
 * Theme utility functions for managing theme persistence and CSS variables
 */

import { DEFAULT_THEME, themeKeys } from '@theme/themes';

const THEME_STORAGE_KEY = 'theme';

/**
 * Get the saved theme from localStorage
 * @returns {string | null}
 */
export const getSavedTheme = () => {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch (error) {
    console.error('Error reading theme from localStorage:', error);
    return null;
  }
};

/**
 * Save theme preference to localStorage
 * @param {string} theme
 */
export const saveTheme = (theme) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.error('Error saving theme to localStorage:', error);
  }
};

/**
 * Apply theme class to document root
 * @param {string} theme
 */
export const applyTheme = (theme) => {
  const root = document.documentElement;

  // Remove all theme classes
  themeKeys.forEach((key) => {
    root.classList.remove(`theme-${key}`);
  });

  // Add the new theme class
  root.classList.add(`theme-${theme}`);
};

/**
 * Get user's system theme preference
 * @returns {string}
 */
export const getSystemTheme = () => {
  if (
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }
  return DEFAULT_THEME;
};

/**
 * Initialize theme based on saved preference or system preference
 * @returns {string}
 */
export const initializeTheme = () => {
  const savedTheme = getSavedTheme();
  const theme =
    savedTheme && themeKeys.includes(savedTheme)
      ? savedTheme
      : getSystemTheme();
  applyTheme(theme);
  return theme;
};

/**
 * Get next theme in the cycle
 * @param {string} currentTheme
 * @returns {string}
 */
export const getNextTheme = (currentTheme) => {
  const currentIndex = themeKeys.indexOf(currentTheme);
  const nextIndex = (currentIndex + 1) % themeKeys.length;
  return themeKeys[nextIndex];
};
