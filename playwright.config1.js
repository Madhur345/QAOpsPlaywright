// @ts-check
import { chromium, defineConfig, devices } from '@playwright/test';
import { channel } from 'node:diagnostics_channel';
import { permission } from 'node:process';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  retries : 1,
  timeout: 30 * 1000,
  expect: {
    timeout: 6000 // Global level expect timeout
  },
  reporter: 'html',
  projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        actionTimeout: 10 * 1000,
        //navigationTimeout : 60 * 1000,
        screenshot: 'on',
        trace: 'on',
        video: 'retain-on-failure',
        ignoreHttpsErrors:true,
        permission:['geolocation'],
        //viewport: { width: 400, height: 400 }
        //...devices['Galaxy S24']
      }

    },
    {
      name: 'firefox',
      use: {
        browserName: 'firefox',
        headless: false,
        actionTimeout: 10 * 1000,
        //navigationTimeout : 60 * 1000,
        screenshot: 'on',
        trace: 'on',
        //viewport: { width: 1320, height: 1080 }
        ...devices['iPhone 11']
      }



    }


  ],


});
module.exports = config