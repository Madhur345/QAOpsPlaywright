Feature: Ecommerce validation
@Validation
Scenario Outline: Scenario Outline name: Verify the error message
		Given a login to Ecommerce2 application with "<username>" and "<password>"
		Then Verify Error message is displayed


        Examples:
            | username             | password |
            | vishal@gmail.com     | 1233434  |
            | vishal100@gmail.com  | 12334345 |
