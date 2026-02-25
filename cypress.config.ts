import { defineConfig } from "cypress";
import { allureCypress } from "allure-cypress/reporter";
import createBundler from "@bahmutov/cypress-esbuild-preprocessor";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import { createEsbuildPlugin } from "@badeball/cypress-cucumber-preprocessor/esbuild";
import cypressOnFix from "cypress-on-fix";
import * as os from "node:os";
const allureWriter = require("@shelex/cypress-allure-plugin/writer");

export default defineConfig({

  e2e: {
    env: {
      maxnotifyurl: "https://u2-test.levarti.com/notify/login",
      maxnotifyEmail: 'EASYJET.Test4@easyJet.onmicrosoft.com',
      maxnotifyusername: 'Europe\\EASYJET.Test4',
      maxnotifypassword: '8Fqy(%EUNB3*uD',
       username: 'EASYJET.Test4@easyJet.onmicrosoft.com',
       password: '8Fqy(%EUNB3*uD',
      ssoLoginUrl: "https://login.microsoftonline.com/39d6d41d-c7ca-4a42-ae3b-0fba82be994b/saml2?SAMLRequest=pZI9b9swEIb3%2FgqBOyWKkj9EWArUBkEDpIhrKRmyUeIpJkCRLo8y2v76ynaMpkuWjge8H8d7uLn5OZroCB61syVJY0YisL1T2r6W5Km9o2tyU33aoBwNP4h6Cnu7gx8TYIhqRPBh9n1xFqcRfAP%2BqHt42j2UZB%2FCAUWShFkZw%2B9fMeYyluBdgnswJjkFJk3zmEijJSYKBjmZUJ8GEt3OJm1lOO90TTLuVdt41L136IbgrNEW4t6NSVaopcpTRftVL2kuc04lZB1lQyfXvIOiyLtzISfRnfM9nJ9RkkEaBBLd35ak3n1nsFymfE3TQi3onJbRTuUFHWQGbKnUWsls1uJWIuoj%2FHUjTnBvMUgbSsIZX1C2oixt2UqwXGSLeJVmLyTaehdc78xnbS%2FHnbwVTqJGYeUIKEIvmvrbg%2BAxE91FhOJr227p9rFpSfR8hcRPkGZsFsUFy8dZh7diUl0oivPG%2Fn3CxwHyyplU%2F0F1k7xvr97Gf79U9Qc%3D&RelayState=531217d8-d003-4ff2-91a1-1403ce5cb687",
      // baseUrl: "https://pre.ezy.s4a.aero/shell",
      baseUrl: "https://test.ezy.s4a.aero/shell",
      companyId: "easyjet",
      adminUserName: "ankit.sharma@easyjet.com",
      adminPassword: "Welcome1",
      // experimentalFetchPolyfill: true,
      // experimentalSessionAndOrigin: true,
      // experimentalModifyObstructiveThirdPartyCode: true,
      // experimentalCspAllowList: false,
      // experimentalOriginDependencies: true,

      allure: {
        enable: true,
      },
      allureResultsPath: 'allure-results',
      allureReportPath: 'allure-report',
    },
    retries: {
      runMode: 1,
      openMode: 2
    },
    chromeWebSecurity: false,

    // experimentalSourceRewriting: false,

    defaultCommandTimeout: 200000,
    specPattern: 'cypress/e2e/**/*.feature',
    screenshotsFolder: 'cypress/screenshots',
    trashAssetsBeforeRuns: true,
    video: true,
    videosFolder: 'cypress/videos',
    pageLoadTimeout: 180000, // Reduce from default 60000
    screenshotOnRunFailure: true,
    // baseUrl: "https://test.ezy.s4a.aero/shell/",
    // chromeWebSecurity: false,
    async setupNodeEvents(on, config) {
      on = cypressOnFix(on);
      await addCucumberPreprocessorPlugin(on, config);

      on("file:preprocessor", createBundler({
        plugins: [createEsbuildPlugin(config)],
      }));

      allureWriter(on, config);

      on('before:browser:launch', (browser, launchOptions) => {
        // if (browser.name === 'chrome' && browser.isHeadless) {
        if (browser.name === 'chrome') {
          // fullPage screenshot size is 1400x1200 on non-retina screens
          // and 2800x2400 on retina screens
          launchOptions.args.push('--window-size=1400,1200');
          // launchOptions.args.push("--incognito");

          // force screen to be non-retina (1400x1200 size)
          launchOptions.args.push('--force-device-scale-factor=1');

          // force screen to be retina (2800x2400 size)
          // launchOptions.args.push('--force-device-scale-factor=2')
        }

        if (browser.name === 'electron') {
          // fullPage screenshot size is 1400x1200
          launchOptions.preferences.width = 1400;
          launchOptions.preferences.height = 1200;
          // launchOptions.preferences.incognito = true;
        }

        if (browser.name === 'firefox' && browser.isHeadless) {
          // menubars take up height on the screen
          // so fullPage screenshot size is 1400x1126
          launchOptions.args.push('--width=1400');
          launchOptions.args.push('--height=1200');
        }

        if (browser.name === 'Edge' && browser.isHeadless) {
          // Set Edge window size for headless mode
          launchOptions.args.push('--window-size=1400,1200');
        }

        return launchOptions;
      });

      allureCypress(on, config, {
        environmentInfo: {
          os_platform: os.platform(),
          os_release: os.release(),
          os_version: os.version(),
          node_version: process.version,
        },
      });
      config.env = {
        ...config.env,
        cucumber: {
          stepDefinitions: 'cypress/e2e/step_definitions/**/*.ts',
        },
      };

      return config;
    }
  },

  experimentalModifyObstructiveThirdPartyCode: true,
});