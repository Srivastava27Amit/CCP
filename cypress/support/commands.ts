import { profile } from 'console';
import { loginPage } from '../support/selectors/loginPage';
import { profilePage } from '../support/selectors/profilePage';
import { adminSettingPage } from './selectors/adminSetting';
import 'cypress-real-events/support';
const samlLoginUrl = Cypress.env("ssoLoginUrl")
/// <reference types="cypress" />
export { }
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
declare global {
    namespace Cypress {
        interface Chainable {
            login_CCP(username: string, password: string, companyId: string): Chainable<void>
            drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
            dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
            visit(originalFn: CommandOriginalFn<any>, url: string, options: Partial<VisitOptions>): Chainable<Element>
            getEmployeDetails(employeeName: string): Chainable<void>
            logOut(): Chainable<void>
            resetPassword(): Chainable<void>

        }
    }
}

Cypress.Commands.add('login_CCP', (username: string, password: string, SPECIFIC_DROPDOWN_VALUE: string) => {
    cy.wait(2000, { log: false });
    
    cy.origin("https://login.microsoftonline.com",
        {
            args: {
                username,
                password,
            },
        },
        ({ username, password }) => {
            cy.visit(Cypress.env("baseUrl"));
            cy.get('input[type="email"]').type(username);
            cy.get('input[type="submit"]').click();
            cy.get('input[placeholder="Password"]').type(password);
            cy.get('input[type="submit"]').click();
            cy.wait(300);
        });
    cy.get(loginPage.selectDropdown).click();
    cy.get(loginPage.allOptions, { timeout: 6000 }).contains(SPECIFIC_DROPDOWN_VALUE).click();
   
    cy.get(loginPage.enterSelection).click();
    cy.wait(1000, { log: false });
    cy.url().should('include', '#//portal//');
    cy.get(loginPage.homeLogo, { timeout: 60000 }).should('be.visible');
    
});

Cypress.Commands.add('logOut', () => {
    cy.get(profilePage.userProfile).click();
    cy.get(profilePage.logOut).click({ force: true });
});
Cypress.Commands.add('resetPassword', () => {
    cy.get(adminSettingPage.edit).click();
    cy.get(adminSettingPage.resetPassword).click();
    cy.get(adminSettingPage.newPassword).type(Cypress.env('password'));
    cy.get(adminSettingPage.confirmPassword).type(Cypress.env('password'));
    cy.get(adminSettingPage.save).click();
});
Cypress.Commands.add('getEmployeDetails', (employeeName: string) => {
    cy.login(Cypress.env('adminUserName'), Cypress.env('adminPassword'), Cypress.env('companyId'));
    cy.get(adminSettingPage.leftMenu).click();
    cy.wait(500);
    cy.get(adminSettingPage.adminSetting).click();
    cy.wait(500);

    cy.url().should('include', '/index#admin');

    cy.get('body').then(($body) => {
        const el = $body.find(adminSettingPage.adminSetting);
        if (el.is(':visible')) {
            cy.get(adminSettingPage.adminSetting).click({ force: true });
        } else {
            cy.log('Admin Settings not found or not visible — skipping');
        }
    });
    cy.get(adminSettingPage.expand).should("be.visible").click();

    cy.get(adminSettingPage.masterData).click();
    cy.get(adminSettingPage.people).click();

    cy.get(adminSettingPage.search).type(employeeName);

    cy.get(adminSettingPage.personalList)
        .contains(employeeName)
        .click();
    cy.get("div[data-qa='reportsToPersonId_wrapper']").invoke('text').then(text => cy.wrap(text.trim()).as('reportsToValue'));

    cy.get('@reportsToValue').then((username) => {
        cy.get(adminSettingPage.search).clear();
        cy.get(adminSettingPage.search).type(username);

        cy.get(adminSettingPage.personalList)
            .contains(username)
            .click();
    });


    cy.get(adminSettingPage.userName)
        .invoke('text')
        .then((username) => cy.wrap(username.trim()).as('username'));
    cy.resetPassword();
    cy.logOut();
});
