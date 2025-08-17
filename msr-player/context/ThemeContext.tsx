import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

type AccentColor = 'teal' | 'blue' | 'purple' | 'rose' | 'green' | 'yellow' | 'orange';

interface Theme {
  accentColor: AccentColor;
  logoText: string;
}

interface ThemeContextType {
  theme: Theme;
  setTheme: React.Dispatch<React.SetStateAction<Theme>>;
}

const ACCENT_COLORS: Record<AccentColor, Record<string, string>> = {
  teal: {
    '100': '204 251 241',
    '200': '153 246 228',
    '300': '94 234 212',
    '400': '45 212 191',
    '500': '20 184 166',
  },
  blue: {
    '100': '219 234 254',
    '200': '191 219 254',
    '300': '147 197 253',
    '400': '96 165 250',
    '500': '59 130 246',
  },
  purple: {
    '100': '233 213 255',
    '200': '221 190 254',
    '300': '196 181 253',
    '400': '167 139 250',
    '500': '139 92 246',
  },
  rose: {
    '100': '255 228 230',
    '200': '254 205 211',
    '300': '253 164 175',
    '400': '251 113 133',
    '500': '244 63 94',
  },
  green: {
    '100': '209 250 229',
    '200': '167 243 208',
    '300': '110 231 183',
    '400': '52 211 153',
    '500': '16 185 129',
  },
  yellow: {
    '100': '254 249 195',
    '200': '254 240 138',
    '300': '253 224 71',
    '400': '250 204 21',
    '500': '234 179 8',
  },
  orange: {
    '100': '255 237 213',
    '200': '254 215 170',
    '300': '253 186 116',
    '400': '251 146 60',
    '500': '249 115 22',
  },
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const storedTheme = localStorage.getItem('app-theme');
      if (storedTheme) {
        return JSON.parse(storedTheme);
      }
    } catch (error) {
      console.error('Could not parse stored theme:', error);
    }
    return { accentColor: 'orange', logoText: "Messenger Studies La'Shir" };
  });

  useEffect(() => {
    try {
      localStorage.setItem('app-theme', JSON.stringify(theme));

      const root = document.documentElement;
      const colors = ACCENT_COLORS[theme.accentColor];
      root.style.setProperty('--color-primary-100', colors['100']);
      root.style.setProperty('--color-primary-200', colors['200']);
      root.style.setProperty('--color-primary-300', colors['300']);
      root.style.setProperty('--color-primary-400', colors['400']);
      root.style.setProperty('--color-primary-500', colors['500']);

    } catch (error) {
      console.error('Could not save theme to localStorage:', error);
    }
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};