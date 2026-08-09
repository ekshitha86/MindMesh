/** Light-only theme — dark mode removed. Always returns light. */
export type Theme = "light";

export function useTheme() {
  // Ensure the document is always in light mode
  if (typeof window !== "undefined") {
    const root = document.documentElement;
    root.classList.remove("dark");
    root.classList.add("light");
    localStorage.setItem("nexus-theme", "light");
  }

  return {
    theme: "light" as Theme,
    toggle: () => {}, // no-op
    setTheme: () => {}, // no-op
    isDark: false,
  };
}
