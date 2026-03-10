import { chromium, firefox, webkit } from '@playwright/test';
export async function getBrowser(browserName: string) {
  switch (browserName) {
    case "firefox": return firefox.launch({ headless: true });
    case "webkit": return webkit.launch({ headless: true });
    default: return chromium.launch({ headless: true });
  }
}