import { defineConfig } from "@playwright/test";

// Runs against the production build (prerendered HTML + hydration), using the installed Chrome.
const viewports = [
  { name: "360x640", width: 360, height: 640, mobile: true },
  { name: "390x844", width: 390, height: 844, mobile: true },
  { name: "412x915", width: 412, height: 915, mobile: true },
  { name: "768x1024", width: 768, height: 1024, mobile: false },
  { name: "1366x768", width: 1366, height: 768, mobile: false },
  { name: "1440x900", width: 1440, height: 900, mobile: false },
];

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  workers: 4,
  reporter: [["list"]],
  timeout: 45_000,
  use: {
    baseURL: "http://localhost:4319",
    channel: "chrome",
    locale: "lt-LT",
  },
  projects: viewports.map((v) => ({
    name: v.name,
    use: { viewport: { width: v.width, height: v.height }, isMobile: v.mobile, hasTouch: v.mobile },
  })),
  webServer: {
    command: "npx vite preview --port 4319 --strictPort",
    url: "http://localhost:4319",
    reuseExistingServer: false, // never test another project that happens to use the port
    timeout: 180_000,
  },
});
