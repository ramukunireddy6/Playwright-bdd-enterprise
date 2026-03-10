import { Before, After } from '@cucumber/cucumber';
import config from '../config/config';
import { getBrowser } from '../config/browser';

Before(async function () {
  const browserName = process.env.BROWSER || "chromium";
  this.browser = await getBrowser(browserName);
  this.context = await this.browser.newContext({ baseURL: config.baseURL });
  this.page = await this.context.newPage();
});

After(async function () {
  await this.browser.close();
});