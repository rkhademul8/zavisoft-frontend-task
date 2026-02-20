import { readFileSync } from "node:fs";
import { join } from "node:path";

import type { NextConfig } from "next";

const packageJsonPath = join(process.cwd(), "package.json");

const getPackageVersion = () => {
  try {
    const packageJson = JSON.parse(readFileSync(packageJsonPath, "utf8"));
    return String(packageJson.version ?? "unknown");
  } catch {
    return "unknown";
  }
};

const projectMeta = {
  title: "KICKS Storefront",
  version: getPackageVersion(),
  mode: process.env.NODE_ENV ?? "development",
  API_BASE_URL:
    process.env.API_BASE_URL?.trim() || "https://api.escuelajs.co/api/v1",
};

const printEnvBanner = () => {
  if (process.env.__KICKS_ENV_BANNER_PRINTED === "true") return;

  const rows: Array<[string, string]> = [
    ["Project", projectMeta.title],
    ["Version", projectMeta.version],
    ["Mode", projectMeta.mode],
    ["API_BASE_URL", projectMeta.API_BASE_URL],
  ];

  const keyWidth = Math.max(...rows.map(([key]) => key.length));
  const valueWidth = Math.max(...rows.map(([, value]) => value.length));
  const innerWidth = keyWidth + valueWidth + 7;

  const top = `┏${"━".repeat(innerWidth)}┓`;
  const mid = `┣${"━".repeat(innerWidth)}┫`;
  const bottom = `┗${"━".repeat(innerWidth)}┛`;

  const titleText = `${projectMeta.title} startup config`;
  const titlePadding = Math.max(0, innerWidth - titleText.length);

  const lines = [
    "",
    "\x1b[38;5;33m" + top,
    `┃ ${titleText}${" ".repeat(titlePadding - 1)}┃`,
    mid,
    ...rows.map(
      ([key, value]) =>
        `┃ ${key.padEnd(keyWidth)} : ${value.padEnd(valueWidth)} ┃`,
    ),
    bottom + "\x1b[0m",
    "",
  ];

  console.log(lines.join("\n"));
  process.env.__KICKS_ENV_BANNER_PRINTED = "true";
};

printEnvBanner();

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
