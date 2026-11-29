import type { NextConfig } from 'next';

// v1: jokios serverio logikos — visi ekranai client components.
// `output: 'export'` neįjungtas, kad MVP galėtų pridėti Route Handlers.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // „N“ ženkliukas kampe uždengdavo telefono įrankių juostą (ir trukdė Playwright paspaudimams)
  devIndicators: false,
  agentRules: false, // next dev nekuria AGENTS.md (taisyklės — CLAUDE.md)
  // iPad tame pačiame Wi-Fi: next dev -H 0.0.0.0 → http://<mac-ip>:3000
  allowedDevOrigins: ['127.0.0.1', '192.168.*.*', '10.*.*.*', '172.16.*.*', '*.local'],
};

export default nextConfig;
