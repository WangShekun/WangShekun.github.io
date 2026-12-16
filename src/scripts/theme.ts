type Theme = "light" | "dark";

const toggle = document.querySelector<HTMLButtonElement>(".theme-toggle");

const savedTheme = (): Theme | null => {
  try {
    const value = localStorage.getItem("theme");
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
};

let preference = savedTheme();

const applyTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  const label = `Switch to ${theme === "dark" ? "light" : "dark"} theme`;
  toggle?.setAttribute("aria-label", label);
  toggle?.setAttribute("title", label);
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content", theme === "dark" ? "#18232b" : "#f2f1ec",
  );
};

applyTheme(preference ?? "dark");
if (toggle) toggle.hidden = false;

toggle?.addEventListener("click", () => {
  preference = (preference ?? "dark") === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", preference); } catch {}
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    applyTheme(preference);
    return;
  }
  const rect = toggle.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const style = document.documentElement.style;
  style.setProperty("--theme-origin", `${x}px ${y}px`);
  style.setProperty("--theme-radius", `${Math.ceil(radius)}px`);
  document.startViewTransition(() => applyTheme(preference ?? "dark"));
});

window.addEventListener("storage", (event) => {
  if (event.key !== "theme" && event.key !== null) return;
  preference = savedTheme();
  applyTheme(preference ?? "dark");
});
