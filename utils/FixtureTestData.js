const base = require("@playwright/test")


exports.customTest = base.test.extend(
    {
    placeOrderTestData: {

        username: "madhur5vishal@gmail.com",
        password: "9206384048@Pooh",
        productName: "ZARA COAT 3"


    }


})