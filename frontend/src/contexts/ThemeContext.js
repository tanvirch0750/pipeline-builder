import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('pipeline-theme');
    if (savedTheme) return savedTheme;

    // Check system preference
    if (
      window.matchMedia &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    // Save theme to localStorage
    localStorage.setItem('pipeline-theme', theme);

    // Update document class
    document.body.className = theme;

    // Update CSS variables
    const root = document.documentElement;
    if (theme === 'dark') {
      root.style.setProperty('--bg-primary', '#1a202c');
      root.style.setProperty('--bg-secondary', '#2d3748');
      root.style.setProperty('--bg-tertiary', '#4a5568');
      root.style.setProperty('--card-bg', '#2d3748');
      root.style.setProperty('--card-border', '#4a5568');
      root.style.setProperty('--text-primary', '#f7fafc');
      root.style.setProperty('--text-secondary', '#e2e8f0');
      root.style.setProperty('--text-tertiary', '#a0aec0');
      root.style.setProperty('--primary-blue', '#4299e1');
      root.style.setProperty('--primary-purple', '#9f7aea');
      root.style.setProperty('--primary-green', '#48bb78');
      root.style.setProperty('--primary-red', '#f56565');
      root.style.setProperty('--primary-orange', '#ed8936');
    } else {
      root.style.setProperty('--bg-primary', '#f7fafc');
      root.style.setProperty('--bg-secondary', '#edf2f7');
      root.style.setProperty('--bg-tertiary', '#e2e8f0');
      root.style.setProperty('--card-bg', '#ffffff');
      root.style.setProperty('--card-border', '#e2e8f0');
      root.style.setProperty('--text-primary', '#1a202c');
      root.style.setProperty('--text-secondary', '#4a5568');
      root.style.setProperty('--text-tertiary', '#718096');
      root.style.setProperty('--primary-blue', '#3182ce');
      root.style.setProperty('--primary-purple', '#805ad5');
      root.style.setProperty('--primary-green', '#38a169');
      root.style.setProperty('--primary-red', '#e53e3e');
      root.style.setProperty('--primary-orange', '#dd6b20');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
