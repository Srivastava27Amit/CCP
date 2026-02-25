// ***********************************************************
// This example support/e2e.ts is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'
import 'cypress-file-upload';
import 'cypress-xpath';
import "allure-cypress";
import '@shelex/cypress-allure-plugin';
// Attach screenshots manually after failure
import * as fs from 'fs';
import * as os from 'os';
import 'cypress-real-events/support';


Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('Failed to load external resource') ||
    err.message.includes('aadcdn.msftauth.net')) {
    return false;
  }
});