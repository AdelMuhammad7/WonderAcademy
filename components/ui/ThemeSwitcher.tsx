"use client";
import { useEffect, useState } from "react";

const themes = ["light", "dark", "cupcake", "corporate", "synthwave", "forest", "dracula"];

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<string>("light");

  useEffect(() => {
    document.querySelector("html")?.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="dropdown dropdown-end">
      <label tabIndex={0} className="btn btn-sm">
        🎨
      </label>
      <ul
        tabIndex={0}
        className="dropdown-content menu p-2 shadow bg-base-200 rounded-box w-40"
      >
        {themes.map((th) => (
          <li key={th}>
            <button onClick={() => setTheme(th)}>{th}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
