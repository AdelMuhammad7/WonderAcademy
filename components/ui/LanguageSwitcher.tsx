"use client";

import { useEffect, useState } from "react";
import i18n from "@/i18n/i18n";

export default function LanguageSwitcher() {
  const [lang, setLang] = useState(i18n.language || "en");

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  // 👇 نخلي الـ state يتحدث لما i18n يغير اللغة
  useEffect(() => {
    const handleLangChanged = (lng: string) => setLang(lng);
    i18n.on("languageChanged", handleLangChanged);

    return () => {
      i18n.off("languageChanged", handleLangChanged);
    };
  }, []);

  return (
    <select
      className="select select-bordered select-sm"
      onChange={(e) => changeLanguage(e.target.value)}
      value={lang} // ✅ مربوط بالـ state
    >
      <option value="en">English</option>
      <option value="ar">العربية</option>
    </select>
  );
}
