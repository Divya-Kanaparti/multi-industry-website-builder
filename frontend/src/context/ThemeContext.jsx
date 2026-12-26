import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

const ThemeContext = createContext(null);

const STORAGE_KEY = 'siteforge_theme';


// Read saved preference; default to light
function getInitialTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'dark'
      ? 'dark'
      : 'light';
  } catch {
    return 'light';
  }
}


export function ThemeProvider({ children }) {

  const [theme, setTheme] = useState(getInitialTheme);

  const isDarkMode = theme === 'dark';


  // Switch between light and dark themes
  const toggleTheme = () => {
    setTheme((previousTheme) =>
      previousTheme === 'light' ? 'dark' : 'light'
    );
  };


  // Save selected theme in browser
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Continue even if browser storage is unavailable
    }
  }, [theme]);


  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDarkMode,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}


export function useTheme() {

  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error(
      'useTheme must be used within ThemeProvider'
    );
  }

  return context;
}