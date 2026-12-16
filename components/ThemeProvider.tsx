"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
} from "react";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  toggleTheme: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

// The pre-paint script sets this class from storage or the OS preference.
// Read the same value after hydration without writing the light default back.
function readTheme(): Theme {
  return document.body.classList.contains("dark") ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.body, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function toggleTheme() {
  const dark = document.body.classList.toggle("dark");
  try {
    localStorage.setItem("ut-theme", dark ? "dark" : "light");
  } catch {
    // The theme still works for this visit when storage is disabled.
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, readTheme, (): Theme => "light");

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
