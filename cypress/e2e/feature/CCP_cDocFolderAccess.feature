Feature: CCP Functionality

  Scenario Outline: Check for "UK_EU_Pilot" having document and folder access.

    Given the specified "<UserRole>" employee is logged into the application
    When the user selects doc application grid
    And navigates to document component
    And user selects SearchForDocuments folder from doc module
    And user performs advance search
    And user enters document name in search box
    And user searches for the document
    Then user is able to search the required document
    And user selects My folder from doc module
    Then user is see details within the selected folder
    And user selects Unread folder from doc module
    And user selects DOCUMENT WITH BOLD from AllFolder of doc module
    And user clicks download document button.
    And user clicks get-link button
    And user copies the link
    Then user is able to succesfully copy the link
    And user closes the infobox
    And user selects SearchForDocuments folder from doc module
    Then user is see details within the selected folder
    And user selects Favorite folder from doc module
    Then user is see details within the selected folder
    And user selects All folder from doc module
    Then user is see details within the selected folder
    And user selects Recently Viewed from doc module
    Then user is see details within the selected folder
    And user selects Today's within Recently Viewed doc module
    Then user is see details within the selected folder
    Examples:

      | UserRole    | Filter   |
      | UK_EU_PILOT | Released |