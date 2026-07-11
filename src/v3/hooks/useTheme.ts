import { useEffect, useState } from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "v3-theme";

export default function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "light" ? "light" : "dark";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, theme);
    // Native form controls / scrollbars follow the active theme
    document.documentElement.style.colorScheme = theme;
    // index.html hardcodes a dark body background (bg-neutral-950) for v2;
    // override it so overscroll/edges match the active v3 theme
    document.body.style.backgroundColor = theme === "dark" ? "#050506" : "#efefee";
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return { theme, toggleTheme };
}
