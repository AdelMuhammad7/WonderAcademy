import type { NextConfig } from "next";
import i18nextConfig from "./next-i18next.config";

const nextConfig: NextConfig = {
  i18n: i18nextConfig.i18n, // 👈 خد بس i18n
};

export default nextConfig;
