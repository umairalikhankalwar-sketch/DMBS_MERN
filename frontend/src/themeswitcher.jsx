import { useEffect, useState } from "react";

const FILES = { flat: "/style.css", "3d": "/style-3d.css" };
const KEY = "ui-theme";

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(KEY);
    if (FILES[saved]) return saved;
  } catch (e) {}
  return "3d";
}

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const link = document.getElementById("theme-css");
    if (link) link.setAttribute("href", FILES[theme]);
    try {
      localStorage.setItem(KEY, theme);
    } catch (e) {}
  }, [theme]);

  return (
    <button
      type="button"
      aria-label="Switch design"
      onClick={() => setTheme(theme === "3d" ? "flat" : "3d")}
      style={{
        position: "fixed",
        right: 18,
        bottom: 18,
        zIndex: 1000,
        padding: "11px 18px",
        border: "2px solid #10302c",
        borderRadius: 999,
        background: "#ffd23f",
        color: "#10302c",
        font: "700 14px/1 system-ui, -apple-system, 'Segoe UI', sans-serif",
        boxShadow: "0 4px 0 #10302c",
        cursor: "pointer",
      }}
    >
      {theme === "3d" ? "Switch to flat" : "Switch to 3D"}
    </button>
  );
}