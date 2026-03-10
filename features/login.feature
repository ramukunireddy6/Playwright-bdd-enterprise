Feature: Login Feature

  Scenario: Successful login
    Given user navigates to login page
    When user logs in with "admin" and "admin123"
    Then dashboard should be visible