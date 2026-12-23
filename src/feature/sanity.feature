Feature: Flipkart Shopping Cart

  Scenario: Search and add notebook to cart

    Given I open the Flipkart website
    And I log in to my Flipkart account

    When I search for "notebook"
    And I open the first product
    And I select the first available product option
    And I select my saved delivery address "Home"
    And I add the product to the cart

    Then I should see notebook in the shopping cart