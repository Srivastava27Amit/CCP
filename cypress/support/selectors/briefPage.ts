export const briefPage = {
    appGrid: '[class="s4a-unselectable icon icon-product-selector"]',
    divSelection: 'div.s4a-font-color-primary-light.s4a-font-type-body-2',
    flightListFilter: 'input[ng-keypress="vm.onInputKeypress($event)"]',
    flightListFilterSearch: '[title="Search"]',
    flightFilterPopUp: '[popover-title="STATUSES"]',

    flightMoreOptions: '[title="MORE OPTIONS"]',
    moreOptionTableRow: 'div.popover-content tbody tr',
    viewBriefingPackage: '[test-locator="dontRetrieveButton"]',
    retrieveBriefingPackage: '[test-locator="RetrieveButton"]',

    logOut: 'Log out',
};

export function selectBriefStatusFilter(filterLabel: string) {
    cy.get('div.flightlist-filter-status-description').click();
    cy.get('table.flightlist-filter-status-popover-table tbody tr').each(($row) => {
        cy.wrap($row).within(() => {
            cy.get('td').eq(1).then(($labelCell) => {
                if ($labelCell.text().trim() === filterLabel) {
                    cy.get('td').eq(0).click();
                }
            });
        });
    });
}

export function selectBriefStatusFilterWithIframe(filterLabel: string) {
    cy.get('iframe').then($iframe => {
        const $body = $iframe.contents().find('body');

        cy.wrap($body)
            .find('div.flightlist-filter-status-description')
            .click();

        cy.wrap($body)
            .find('table.flightlist-filter-status-popover-table tbody tr')
            .should('exist')
            .each(($row) => {
                cy.wrap($row).within(() => {
                    cy.get('td').eq(1).then(($labelCell) => {
                        if ($labelCell.text().trim() === filterLabel) {
                            cy.get('td').eq(0).click();
                        }
                    });
                });
            });
    });
}

export function clickFirstFlightListRowActionMenu() {
    cy.get('iframe').then($iframe => {
        const $body = $iframe.contents().find('body');
        cy.wrap($body)
            .find('div.flightlist-fl-table-data-wrapper tbody tr')
            .first()
            .find('td[ng-click="vm.toggleSelected(true, false)"] [popover-title="MORE OPTIONS"]')
            .click();
    });
}