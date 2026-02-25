import { Given, When, Then, DataTable } from "@badeball/cypress-cucumber-preprocessor";
import * as Utils from '../../support/dateutility';
import { createExpensePage } from '../../support/selectors/createExpensePage';
import { profilePage } from '../../support/selectors/profilePage';
import { approveExpensePage } from '../../support/selectors/approveExpensePage';
import { get } from "http";
import { time } from "console";
import * as allure from "allure-js-commons";
import { briefPage, selectBriefStatusFilter, selectBriefStatusFilterWithIframe, clickFirstFlightListRowActionMenu } from "../../support/selectors/briefPage";

When("the user selects application grid", () => {
    cy.get(briefPage.appGrid).click();
});

When("navigates to brief component", () => {
    cy.get(briefPage.divSelection)
        .contains(/^BRIEF$/)
        .click();

    cy.url().should('include', '//brief//list');
});

When("User clears existing search selection and provides dynamic input with selected {string}", (filter: string) => {
    cy.wait(15000);
    cy.get('iframe').then(($iframe) => {
        const input = $iframe.contents().find('.flightlist-filter-input')[0];
        expect(input).to.exist;

        const originalVal = input.value || '';
        cy.log('Original value:', originalVal);

       input.value = '';
        input.dispatchEvent(new Event('input', { bubbles: true }));

        input.value = 'shift';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        cy.wait(5000);

        selectBriefStatusFilterWithIframe(filter);

        cy.wait(4000);

        ['keydown', 'keypress', 'keyup'].forEach(evt =>
            input.dispatchEvent(new KeyboardEvent(evt, {
                key: 'Enter',
                code: 'Enter',
                keyCode: 13,
                which: 13,
                bubbles: true,
                cancelable: true
            }))
        )

        cy.log('Submitted with value: shift');
    });
});

When("user clears the existing selection", () => {
    cy.wait(15000);
    cy.pause();
    cy.get('iframe')
        .its('0.contentDocument')
        .should('exist')
        .then((doc) => {
            const input = doc.querySelector('.flightlist-filter-input');
            expect(input).to.exist;

            const updatedValue = input.value.replace(/^my\s+/i, '');
            input.value = ''; 
            input.dispatchEvent(new Event('input', { bubbles: true })); 

            input.value = updatedValue;
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
        });

    cy.get('.flightlist-filter-button-search').click();

   cy.url().should('include', '/brief//list');
});

When("User selects specific flight {string}", (filter: string) => {
    selectBriefStatusFilter(filter);
});

When("User selects more icon menu from dynamic list of flights", () => {
    clickFirstFlightListRowActionMenu();
});

When("User selects View from briefing package", () => {

    cy.get('[test-locator="dontRetrieveButton"]')
        .should('be.visible')
        .then(($btn) => {
            $btn[0].dispatchEvent(new Event('mousedown', { bubbles: true }));
            $btn[0].dispatchEvent(new Event('mouseup', { bubbles: true }));
            $btn[0].click();
        });
});


When("User selects view option within more menu", () => {
    cy.get('iframe').then($iframe => {
        const $body = $iframe.contents().find('body');
        cy.wrap($body)
            .find(briefPage.flightMoreOptions)
            .find(briefPage.moreOptionTableRow)
            .contains('View')
            .click();
    });
});

Then("the user is able to add ReportName", () => {
    cy.wait(1000, { log: false });
    cy.wrap("Create Expense " + Utils.getRandomString()).as('reportName');
    cy.get('@reportName').then(name => cy.get(createExpensePage.reportName).type(name));
    cy.get(createExpensePage.reportType).click();
    cy.wait(500, { log: false });
    cy.get(createExpensePage.reportType)
        .invoke('val')
        .should('not.be.empty');
});

Then("the user saves the expense by clicking 'Save'", () => {
    cy.get(createExpensePage.save).contains(createExpensePage.saveText).click();
    cy.get(createExpensePage.addExpense).should("be.visible");
});

Then("the user creates a new expense by clicking 'Create New'", () => {
    cy.get("span").contains(createExpensePage.createNew).click();
});

Then("the user selects 'Airfare' expense type from the 'Air Travel' tab", () => {
    cy.get(createExpensePage.airTravel).click();
    cy.wait(1000, { log: false });
    cy.get(createExpensePage.airFare).click();
});

Then("the user fills in all required details in the form according to the following criteria:", () => {
    cy.wait(2000, { log: false });
    cy.get(createExpensePage.amount).should("be.visible");
    cy.get('@country').then((countryValue) => {
        const randomDate = Utils.getRandomDate(countryValue);

        cy.get(createExpensePage.transactionDate)
            .invoke('val', randomDate)
            .trigger('change', { force: true });
        if (countryValue === "Italy") {
            cy.get('#ITPAYMENTMETHOD').select('Cash');
        }
    });
    cy.get(createExpensePage.amount).type(Utils.getRandomNumber() + ".00");
    cy.get(createExpensePage.businessPurpose).type("Travel to Airport");
    cy.get(createExpensePage.airline).select("easyJet");
    cy.get(createExpensePage.airClass).select("Economy/Coach");
    cy.get('@country').then((countryValue) => {
        const randomDate = Utils.getRandomDate(countryValue);

        cy.get(createExpensePage.airDepartDate)
            .invoke('val', randomDate)
            .trigger('change', { force: true });
    });
    cy.get(createExpensePage.airportLegs).type("Testing");
    cy.contains(createExpensePage.addAttachments).click();

    cy.get(createExpensePage.uploadInput).attachFile("output.pdf")
    cy.wait(500);
});

Then('the user clicks the {string} button to save the form', () => {
    cy.get(createExpensePage.save).contains(createExpensePage.saveText).click();
    cy.get(createExpensePage.lineItem).should("be.visible");
});

Then("the user submits the form successfully", () => {
    cy.get(createExpensePage.submitExpense).click();
    cy.get(createExpensePage.confirmationDetails).should("be.visible");
    cy.wait(2000, { log: false });
    cy.get(createExpensePage.submitExpenseReport).click();
});

Then("the crew retrieved status is available for further operations", () => {
    cy.get('#numPages').should('contain.text', 'of');
    cy.get('#loadingBar').should('be.visible');
    cy.url().should('include', 'VIEW/?mergeBp=false&packageId=&documentType=&doubleSided');
});

When("the approver logs into their account", () => {
    cy.logOut();
    cy.get('@loginUser').then(text => cy.getEmployeDetails(text.trim()));
    cy.wait(1000, { log: false });
    cy.get('@username').then((username) => {
        cy.login(username, Cypress.env('password'), 'easyjet');
    });
});

When("opens the 'Approval Needed' expense report", () => {
    cy.get(approveExpensePage.approvalsBanner).should('be.visible');
    cy.get(approveExpensePage.showApprovalsExpenses).click();
});

Then("the approver should be able to see the reports that need their approval", () => {
    cy.get('i').contains('search').click();
    cy.get(approveExpensePage.searchByExpenseOwner).click();
    cy.wait(1000, { log: false });
    cy.get(approveExpensePage.searchByReportId).should('be.visible').click();
    cy.wait(1000, { log: false });
    cy.get(approveExpensePage.reportsSearchInput).should('be.visible');
    cy.get('@reportId').then(reportId => {
        cy.get(approveExpensePage.reportsSearchInput).type(reportId);
        cy.get(approveExpensePage.approvalSummaryReportItem).should('have.length', 1);
        cy.get('body').find(approveExpensePage.searchByReportId).then($el => {
            cy.log('Found elements:', $el.length);
            if ($el.length === 1 && Cypress.$($el).is(':visible')) {
                cy.log('Clicking the element');
                cy.wrap($el).click();
            } else {
                cy.log('Criteria not met — skipping');
            }
        });

        cy.get(approveExpensePage.reportId).contains(reportId).should('be.visible').click();
    });

});

Then("the approver approves the expense successfully", () => {
    cy.get(approveExpensePage.preApprove).click();
    cy.wait(2000, { log: false });
    cy.xpath(approveExpensePage.confirm).click();
});

Then('the user has not filled in all the required details in the form according to the following criteria:', (dataTable) => {
    cy.wait(2000, { log: false });
    cy.get(createExpensePage.amount).should("be.visible");
    cy.get('@country').then((countryValue) => {
        const randomDate = Utils.getPastRandomDate();

        cy.get(createExpensePage.transactionDate)
            .invoke('val', randomDate)
            .trigger('change', { force: true });
        if (countryValue === "Italy") {
            cy.get('#ITPAYMENTMETHOD').select('Cash');
        }
    });
    cy.get(createExpensePage.businessPurpose).type("AirFare");
    cy.get(createExpensePage.airline).select("Air France");
    cy.get(createExpensePage.airClass).select("Business");
    cy.get('@country').then((countryValue) => {
        const randomDate = Utils.getPastRandomDate(countryValue);

        cy.get(createExpensePage.airDepartDate)
            .invoke('val', randomDate)
            .trigger('change', { force: true });
    });
    cy.get(createExpensePage.airportLegs).type("Testing");

});
When('the user skips adding a receipt while filling in all other required details:', () => {
    cy.wait(2000, { log: false });
    cy.get(createExpensePage.amount).should("be.visible");
    cy.get('@country').then((countryValue) => {
        const randomDate = Utils.getRandomDate(countryValue);

        cy.get(createExpensePage.transactionDate)
            .invoke('val', randomDate)
            .trigger('change', { force: true });
        if (countryValue === "Italy") {
            cy.get('#ITPAYMENTMETHOD').select('Cash');
        }
    });
    cy.get(createExpensePage.amount).type(Utils.getRandomNumber() + ".00");
    cy.get(createExpensePage.businessPurpose).type("Travel to Airport");
    cy.get(createExpensePage.airline).select("easyJet");
    cy.get(createExpensePage.airClass).select("Economy/Coach");
    cy.get('@country').then((countryValue) => {
        const randomDate = Utils.getRandomDate(countryValue);

        cy.get(createExpensePage.airDepartDate)
            .invoke('val', randomDate)
            .trigger('change', { force: true });
    });
    cy.get(createExpensePage.airportLegs).type("Testing");

});
When('the user fixes all violations', () => {
    cy.wait(1000, { log: false });
    cy.get(createExpensePage.edit).click();
    cy.get(createExpensePage.amount).type(Utils.getRandomNumber() + ".00");
    cy.get(createExpensePage.businessPurpose).clear().type("Travel to Airport");
    cy.get(createExpensePage.save).contains(createExpensePage.saveText).click();
    cy.wait(4000, { log: false });
    cy.contains("Receipt required for this expense").should('exist').scrollIntoView();
    cy.xpath(createExpensePage.receiptNotAttached).scrollIntoView().should("be.visible");
    cy.xpath(createExpensePage.receiptNotAttached).scrollIntoView().type("N0t available");
    cy.xpath(createExpensePage.postReceiptNotAttached).click();
});


When('the user provides justification for the warnings', () => {
    cy.xpath(createExpensePage.airLineCompliance).type("EastJet Flight was not available");
    cy.xpath(createExpensePage.postairLineCompliance).click();
    cy.wait(2000, { log: false });
    cy.contains("Airfare Class Compliance").should('exist').scrollIntoView(); 
    cy.xpath(createExpensePage.airFairClass, { timeout: 10000 }).should('exist') 
        .should('be.visible') 
        .scrollIntoView() 
        .click() 
        .type("Economy/Coach was not available", { force: true });
    cy.xpath(createExpensePage.postairFairClass).click();
    cy.wait(2000, { log: false });

    cy.contains("Amount Missing for Expense").should('exist').scrollIntoView();
    cy.xpath(createExpensePage.amountMissing, { timeout: 10000 }).should('exist') 
        .should('be.visible') 
        .scrollIntoView() 
        ;
    cy.wait(1000, { log: false });
    cy.contains("Expense over 90 days old").should('exist').scrollIntoView();
    cy.contains("Expense over 90 days old").should('exist').scrollIntoView();
    cy.xpath(createExpensePage.expense90DaysOld).should("be.visible");
    cy.xpath(createExpensePage.expense90DaysOld).scrollIntoView().type("forgot to raise expense");
    cy.xpath(createExpensePage.postexpense90DaysOld).click();

});

Then('the following warnings are displayed:', (dataTable: DataTable) => {
    const warnings = dataTable.raw().flat(); 

    cy.log('Warnings: ' + JSON.stringify(warnings));

    warnings.forEach((warning) => {
        cy.contains(warning).scrollIntoView().should('be.visible');
    });
});


Then('the following warning is displayed:', (dataTable: DataTable) => {
    cy.wait(1000, { log: false });
    cy.xpath("//div[@data-qa='lineitemListItem']//i[@data-qa='lineitemWarningIcon']").click({ force: true });
    cy.wait(2000, { log: false });
    const warnings = dataTable.raw().flat(); 
    cy.xpath("//div[@role='presentation']/div/div[1]")
        .should('have.text', warnings[0], { timeout: 3000 });
    cy.log('Warnings: ' + JSON.stringify(warnings));
});