"use client";

import Link from "next/link";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import ThemeSwitcher from "@/components/ui/ThemeSwitcher";

function Navbar() {
  return (
    <nav className="navbar bg-base-100 shadow-sm px-6">
      {/* Logo / Brand */}
      <div className="flex-1">
        <Link href="/" className="btn btn-ghost text-xl">
          MyApp
        </Link>
      </div>

      {/* Main Menu */}
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <details>
              <summary>Parent</summary>
              <ul className="bg-base-100 rounded-t-none p-2">
                <li>
                  <Link href="/about">About</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
              </ul>
            </details>
          </li>
        </ul>
      </div>

      {/* Actions (Language + Theme) */}
      <div className="flex gap-4 ml-4">
        <LanguageSwitcher />
        <ThemeSwitcher />
      </div>
    </nav>
  );
}

export default Navbar;
