"use client"

import { useTranslation } from "react-i18next";
import "@/i18n/i18n"; 

export default function Page() {
 const { t } = useTranslation();

  return (
    <main className="min-h-screen">
      <h1 className="text-3xl font-bold">{t("welcome")}</h1>
    </main>
  );
}
