Feature: CCP Functionality

  Scenario Outline: Check for "UK_EU_Pilot" having download and document search access.
    Given the specified "<UserRole>" employee is logged into the application
    When the user selects doc application grid
    And navigates to document component
  
    #Together
    And user selects All folder from doc module
    And user selects DOCUMENT WITH BOLD from AllFolder of doc module
    And user confirms the document read and understood popup
    Examples:

      | UserRole    | Filter   |
      | UK_EU_PILOT | Released |
