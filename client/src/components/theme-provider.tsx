import { createContext, useContext, useEffect } from "react";

type Theme = "dark";

type ThemeProviderContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
};

const ThemeProviderContext = createContext<ThemeProviderContextType | undefined>(undefined);

/**
 * Locked to dark mode — the neo-terminal palette only ships a dark variant.
 * Kept as a provider for backwards compatibility with components that read
 * `useTheme`. Light-mode switching can be re-introduced by widening `Theme`
 * and updating `themeConfig` to include a light palette.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light");
    root.classList.add("dark");
  }, []);

  const value: ThemeProviderContextType = {
    theme: "dark",
    setTheme: () => {},
    toggleTheme: () => {},
  };

  return <ThemeProviderContext.Provider value={value}>{children}</ThemeProviderContext.Provider>;
}

export const useTheme = () => {
  const ctx = useContext(ThemeProviderContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
};
