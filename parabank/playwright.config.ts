import { defineConfig } from '@playwright/test';

export default defineConfig({
  workers: 1, retries: 0, forbidOnly: true, timeout: 45000,
  reporter: [['list'], ['html', {open:'never'}]],
  use: {
    baseURL: 'http://127.0.0.1:8080/parabank/',
    launchOptions: {executablePath: process.env.CHROMIUM_PATH},
    extraHTTPHeaders: {},
  }
});
