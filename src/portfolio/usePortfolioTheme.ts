import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export function usePortfolioTheme() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    try {
      if (localStorage.getItem("swe-portfolio-theme") === "dark") setTheme("dark");
    } catch { /* Storage is optional. */ }
  }, []);

  useEffect(() => {
    document.documentElement.style.colorScheme = theme;
    document.documentElement.setAttribute("data-bs-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    try {
      localStorage.setItem("swe-portfolio-theme", next);
    } catch { /* The theme still works for this visit. */ }
  };

  return { theme, toggleTheme };
}
