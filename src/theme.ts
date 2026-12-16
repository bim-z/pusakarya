export const themes = ["light", "dark", "blue", "red", "pink", "green"] as const;

export type theme = (typeof themes)[number];

export function pick(): theme {
  const value = localStorage.getItem("theme");
  if (themes.includes(value as theme)) return value as theme;
  return "light";
}

export function apply(value: theme) {
  document.documentElement.setAttribute("data-theme", value);
  localStorage.setItem("theme", value);
}
