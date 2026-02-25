import { Given, When, Then, DataTable } from "@badeball/cypress-cucumber-preprocessor";
import * as Utils from '../../support/dateutility';
import { createExpensePage } from '../../support/selectors/createExpensePage';
import { profilePage } from '../../support/selectors/profilePage';
import { approveExpensePage } from '../../support/selectors/approveExpensePage';
import { get } from "http";
import { time } from "console";
import * as allure from "allure-js-commons";
import { documentPage, selectBriefStatusFilter, selectBriefStatusFilterWithIframe, clickFirstFlightListRowActionMenu } from "../../support/selectors/docPage";
import 'cypress-real-events/support';

When("the user selects doc application grid", () => {
    cy.get(documentPage.appGrid).click();
});

When("navigates to document component", () => {
    cy.get(documentPage.divSelection)
        .contains(/^DOC$/)
        .click();

    cy.url().should('include', '//doc//legacy');
});

When("user selects My folder from doc module", () => {

    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .wait(3000)
        .find('frame[src="/doc/cdm/documentsMenu.htm"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(5000);
            const $btn = innerDoc?.querySelector('#my_documents_menu_item');

            expect($btn).to.exist;
            console.log('Found button:', $btn?.innerText.trim());


            cy.wrap($btn)
                .click();

        });
});
When("user selects Unread folder from doc module", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .wait(3000)
        .find('frame[src="/doc/cdm/documentsMenu.htm"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(5000);
            const $btn = innerDoc?.querySelector('#unread_menu_handler');

            expect($btn).to.exist;
            console.log('Found button:', $btn?.innerText.trim());


            cy.wrap($btn)
                .click();

        });
});

When("user selects Favorite folder from doc module", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .wait(3000)
        .find('frame[src="/doc/cdm/documentsMenu.htm"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(5000);
            const $btn = innerDoc?.querySelector('#favorite_documents_menu_item');

            expect($btn).to.exist;
            console.log('Found button:', $btn?.innerText.trim());


            cy.wrap($btn)
                .click();

        });
});

When("user selects All folder from doc module", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .wait(3000)
        .find('frame[src="/doc/cdm/documentsMenu.htm"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(5000);
            const $btn = innerDoc?.querySelector('#all_documents_menu_item');

            expect($btn).to.exist;
            console.log('Found button:', $btn?.innerText.trim());


            cy.wrap($btn)
                .click();

        });
});

Then("user is see details within the selected folder", () => {

});

When("user selects PilotFormsLibrary folder from AllFolder of doc module", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(3000);

            const pilotFormsBtn = Array.from(innerDoc.querySelectorAll('span.folder-row.icon-folder.element_name'))
                .find(el => (el as HTMLElement).innerText.trim() === 'Pilot Forms Library');

            expect(pilotFormsBtn).to.exist;
            cy.wrap(pilotFormsBtn).click();
        });
});

When("user stores the folder row document name", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .then(($body) => {
            const span = $body.find('span.folder-row.icon-folder.document-bold.element_name')[0];
            expect(span).to.exist;

            const folderName = span.innerText.trim();
            cy.wrap(folderName).as('storedFolderName'); // Optional alias
            Cypress.env('storedFolderName', folderName); // Save to env for reuse

            cy.log(`Stored folder name: ${folderName}`);
            cy.wrap($body).contains('span.folder-row.icon-folder.document-bold.element_name').click();
        });
});

//this is an unread and direct available file on ALL folders
When("user selects CrewPersonalBelongings folder from AllFolder of doc module", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .wait(10000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(3000);

            const pilotFormsBtn = Array.from(innerDoc.querySelectorAll('span.document-row.document-bold.icon-document-confirm.element_name '))
                .find(el => (el as HTMLElement).innerText.trim() === ' 16may (2)');

            expect(pilotFormsBtn).to.exist;
            cy.wrap(pilotFormsBtn).click();
        });
});
When("user selects DOCUMENT WITH BOLD from AllFolder of doc module", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .should('exist')
        .wait(10000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            
            const pilotFormsBtn = Array.from(innerDoc.querySelectorAll('span.document-row.document-bold.icon-document-confirm.element_name'))
                .find(el => (el as HTMLElement).innerText.trim() === 'A pdf-sample2');

            (pilotFormsBtn as HTMLElement)?.scrollIntoView({ behavior: 'auto', block: 'center' });

            expect(pilotFormsBtn).to.exist;
            cy.wrap(pilotFormsBtn).click();
        });
});

When("user confirms the document read and understood popup", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(3000);

            const confirmBtn = innerDoc.querySelector('#confirmation-button');
            expect(confirmBtn).to.exist;

            (confirmBtn as HTMLElement)?.scrollIntoView({ behavior: 'auto', block: 'center' });
            cy.wrap(confirmBtn).click();
        });
});

When("user marks the opened document unread.", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(3000);

            const unreadBtn = innerDoc.querySelector('#btn-mark-document');
            expect(unreadBtn).to.exist;

            (unreadBtn as HTMLElement)?.scrollIntoView({ behavior: 'auto', block: 'center' });
            cy.wrap(unreadBtn).click();
        });
});

When("user marks the opened document read.", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(3000);

            const unreadBtn = innerDoc.querySelector('#btn-mark-document');
            expect(unreadBtn).to.exist;

            (unreadBtn as HTMLElement)?.scrollIntoView({ behavior: 'auto', block: 'center' });
            cy.wrap(unreadBtn).click();
        });
});

When("user clicks download document button.", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(3000);

            const unreadBtn = innerDoc.querySelector('#download-button');
            expect(unreadBtn).to.exist;

            (unreadBtn as HTMLElement)?.scrollIntoView({ behavior: 'auto', block: 'center' });
            cy.wrap(unreadBtn).click();
        });
    // cy.pause();
});

When("user clicks get-link button", () => {
    cy.wait(5000);
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(3000);

            const unreadBtn = innerDoc.querySelector('#get-link-button');
            expect(unreadBtn).to.exist;

            (unreadBtn as HTMLElement)?.scrollIntoView({ behavior: 'auto', block: 'center' });
            cy.wrap(unreadBtn).click();
        });
});

When("user copies the link", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            const urlInput = innerDoc.querySelector('input[name="url"]');
            expect(urlInput).to.exist;

            (urlInput as HTMLInputElement).focus();
            (urlInput as HTMLInputElement).select();

            innerDoc.execCommand('copy');
        });
});


Then("user is able to succesfully copy the link", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            const infoBox = innerDoc.querySelector('#box_info');

            expect(infoBox).to.exist;
        });
});

Then("user closes the infobox", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            const closeButton = innerDoc.querySelector('#close-button');

            (closeButton as HTMLElement)?.scrollIntoView({ behavior: 'auto', block: 'center' });
            cy.wrap(closeButton).click();
        });
});

When("user clicks print button", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(3000);

            const unreadBtn = innerDoc.querySelector('#print-button');
            expect(unreadBtn).to.exist;

            (unreadBtn as HTMLElement)?.scrollIntoView({ behavior: 'auto', block: 'center' });
            cy.wrap(unreadBtn).click();
        });
});

When("user exists from print document", () => {
    cy.get('body').type('{esc}');
});

When("user identifies and unfavorites the active starred doc row from AllFolder of doc module_PRINTING", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .first()
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            const rows = innerDoc.querySelectorAll('table.content_white.main_content_table_position tbody tr[type="document"]');
            for (const row of rows) {
                const favOk = row.querySelector('td.favorite_column span.icon_favorite.favorite_ok');
                const favNot = row.querySelector('td.favorite_column span.icon_favorite.favorite_not');
                const labelSpan = row.querySelector('span.document-row.document-bold.icon-document-confirm.element_name');
                if (labelSpan && (favOk || favNot)) {
                    const labelText = labelSpan.textContent.trim();
                    Cypress.env('selectedDocumentLabel', labelText);
                    cy.wrap($frame)
                        .its('0.contentDocument.body')
                        .should('not.be.empty')
                        .then(cy.wrap)
                        .within(() => {
                            cy.contains('span.element_name', labelText).wait(5000).click();
                        });

                    break;
                }
            }
        })
});

When("user selects Today's within Recently Viewed doc module", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/documentsMenu.htm"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(3000);

            const todayBtn = Array.from(innerDoc.querySelectorAll('span.recently_viewed'))
                .find(el => (el as HTMLElement).innerText.trim() === 'Today');
            expect(todayBtn).to.exist;
            cy.wrap(todayBtn).click();
        });
});

When("user selects Recently Viewed from doc module", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/documentsMenu.htm"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(3000);

            const btn = Array.from(innerDoc.querySelectorAll('span.icon-catalog'))
                .find((el) => (el as HTMLElement).innerText.trim() === 'Recently Viewed');

            expect(btn).to.exist;
            cy.wrap(btn).click();
            
        });
});

When("user selects SearchForDocuments folder from doc module", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/documentsMenu.htm"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(3000);

            const btn = Array.from(innerDoc.querySelectorAll('span.icon-advanced-search'))
                .find((el) => (el as HTMLElement).innerText.trim() === 'Search for Documents');

            expect(btn).to.exist;
            cy.wrap(btn).click();
        });
});

When("user enters document name in search box", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(3000);

            const btn = innerDoc.querySelector('#searchCriteriaView');

            expect(btn).to.exist;
            (btn as HTMLElement)?.scrollIntoView({ behavior: 'auto', block: 'center' });
            cy.wrap(btn).click().type('A pdf-sample2');
        });
});

Then("user is able to search the required document", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(3000);

            const btn = innerDoc.querySelectorAll('a.adv_search_img');

            expect(btn).to.exist;

            cy.pause();
        });
});

When("user performs advance search", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .wait(3000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            cy.wait(3000);

            const btn = innerDoc.querySelector('#advancedSearchType');

            expect(btn).to.exist;
            cy.wrap(btn).click();
        });
});

When("user searches for the document", () => {
    cy.get('iframe[src="/doc/cdm/documentsWithoutTopMenu.htm"]')
        .its('0.contentDocument.body')
        .should('not.be.empty')
        .then(cy.wrap)
        .find('frame[src="/doc/cdm/showAllDocuments.html?table=all_documents"]')
        .should('exist')
        .wait(10000)
        .then($frame => {
            const innerDoc = $frame[0].contentDocument || $frame[0].contentWindow.document;
            
            const pilotFormsBtn = innerDoc.querySelectorAll('a.button2.green.center.advanced-search-button');
            expect(pilotFormsBtn).to.exist;

            cy.get(pilotFormsBtn).click();
        });
});


When("User selects  {string}", (filter: string) => {
    cy.wait(15000);cy.get('iframe').then(($iframe) => {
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


When("User selects retrieve from briefing package", () => {

    cy.get('[test-locator="retrieveButton"]')
        .should('be.visible')
        .then(($btn) => {
            $btn[0].dispatchEvent(new Event('mousedown', { bubbles: true }));
            $btn[0].dispatchEvent(new Event('mouseup', { bubbles: true }));
            $btn[0].click();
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