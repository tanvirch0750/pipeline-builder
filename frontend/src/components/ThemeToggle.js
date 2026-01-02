import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

export const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="theme-toggle">
      <button
        onClick={toggleTheme}
        className="theme-toggle-button"
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      >
        {theme === 'light' ? (
          <>
            <span className="theme-icon">🌙</span>
            <span className="theme-text">Dark Mode</span>
          </>
        ) : (
          <>
            <span className="theme-icon">☀️</span>
            <span className="theme-text">Light Mode</span>
          </>
        )}
      </button>
      <div className="theme-indicator">
        <div className={`theme-dot ${theme}`}></div>
      </div>
    </div>
  );
};
