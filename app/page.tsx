"use client"

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import "@/i18n/i18n"; 
import Loading from "@/components/Loading/Loading";
import Main from "@/components/main/Main"


export default function Page() {
  const { t } = useTranslation();
    const [loading, setLoading] = useState(true);


  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loading />;
  }
  return (
    <>
                <Main />

      <main className="min-h-screen">
        <h1 className="text-3xl font-bold">{t("welcome")}</h1>
      </main>
    </>
    );
  }

