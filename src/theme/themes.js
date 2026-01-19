/**
 * Theme configuration file
 * Add new themes here to make them available in the application
 *
 * NOTE: Theme colors are defined in src/index.css as CSS variables.
 * To add a new theme:
 * 1. Add theme entry here with name and key
 * 2. Add corresponding .theme-{key} class in index.css with color variables
 */

export const themes = {
  light: {
    name: 'Light',
    key: 'light',
  },
  dark: {
    name: 'Dark',
    key: 'dark',
  },
  green: {
    name: 'Green',
    key: 'green',
  },
  blue: {
    name: 'Blue',
    key: 'blue',
  },
};

// Array of theme keys for easy iteration
export const themeKeys = Object.keys(themes);

// Default theme
export const DEFAULT_THEME = 'light';
