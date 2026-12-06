Feature: Ecommerce validation

@Regression

Scenario: Placing the orders
  Given Login to Ecommerce application using "madhur5vishal@gmail.com" and "9206384048@Pooh"
  When Add "ZARA COAT 3" to cart
  Then Verify "ZARA COAT 3" is displayed in cart
  When Enter valid details and Place the order
  Then Verify order is present in Order History page


Scenario: Placing the orders and checking details
  Given Login to Ecommerce application using "madhur5vishal@gmail.com" and "9206384048@Pooh"
  When Add "ZARA COAT 3" to cart
  Then Verify "ZARA COAT 4" is displayed in cart
  When Enter valid details and Place the order
  Then Verify order is present in Order History page