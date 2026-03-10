import { Page, expect } from '@playwright/test';
export class BasePage {
  constructor(protected page: Page) {}
  async navigate(url: string) { await this.page.goto(url); }
  async click(locator: string) { await this.page.locator(locator).click(); }
  async type(locator: string, value: string) { await this.page.locator(locator).fill(value); }
  async waitForVisible(locator: string) { await expect(this.page.locator(locator)).toBeVisible(); }
}