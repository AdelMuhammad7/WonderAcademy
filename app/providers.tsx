"use client";

import { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  // هنا تقدر تضيف Redux, ThemeProvider ... إلخ
  return <>{children}</>;
}
