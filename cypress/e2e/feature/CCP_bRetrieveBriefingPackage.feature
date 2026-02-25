Feature: CCP Functionality

  Scenario Outline: Brief Check for "UK_EU_Pilot" having viewing, retrieving & save briefing packages access.
    Given the specified "<UserRole>" employee is logged into the application
    When the user selects application grid
    And navigates to brief component
    And User clears existing search selection and provides dynamic input with selected "<Filter>"
    And User selects more icon menu from dynamic list of flights
    And User selects view option within more menu
    And User selects retrieve from briefing package
    Then the crew retrieved status is available for further operations
Examples:

      | UserRole    | Filter   |
      | UK_EU_PILOT | Released |
