import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import { loginPage } from '../../support/selectors/loginPage';
import { TIMEOUT } from 'dns';
import { adminSettingPage } from '../../support/selectors/adminSetting';
export const mnaUsers = [
  { country: 'Netherlands', username: 'nlemp@easyjet.com', loginId: 'Netherlands MA' },
  { country: 'Italy', username: 'itemp@easyjet.com', loginId: 'Italy MA' },
  { country: 'Austria', username: 'atemp@easyjet.com', loginId: 'Austria MA' },
  { country: 'Swiss', username: 'swissma@easyjet.com', loginId: 'Swiss MA' },
  { country: 'UK', username: 'ukemp@easyjet.com', loginId: 'UK MA' },
];
Given('the specified {string} employee is logged into the application', (UserRole: string) => {

  const username = Cypress.env('username');
  const password = Cypress.env('password');
  cy.login_CCP(username, password, UserRole);

  cy.url().reload();

  cy.get(loginPage.homeLogo, { timeout: 60000 }).should('be.visible');

});
Given('the user enters a correct username and password', () => {
  cy.visit('/'); 
  cy.get(loginPage.usernameInput).type(Cypress.env('adminUserName'));
  cy.get(loginPage.passwordInput).type(Cypress.env('password'));

});
When('the user clicks on the login button', () => {
  
  cy.get(loginPage.submitButton).click();
});
When('the user enters an incorrect company ID', () => {
 cy.get(loginPage.companyIdInput).type("Sopra Steria");
});
Then('the user should see an error message: {string}', (errorMessage) => {
  cy.get(loginPage.wrongCredentialsError).should('have.text', errorMessage, { timeout: 2000 });

});


