// Runs in <head> before first paint: applies the saved theme ("dn-theme"), else the system setting.
// Kept out of ThemeToggle.tsx because that is a client module and the root layout is a server component.
export const THEME_SCRIPT = `try{var t=localStorage.getItem("dn-theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;
