
const { expect } = require("@playwright/test")

const { customTest } = require("../utils/fixture.js");


customTest("Fixture Demo", async ({ authenicatedPage, createOrder, testOrderData }) => {

    await authenicatedPage.goto("https://rahulshettyacademy.com/client/");
    await authenicatedPage.locator("button[routerlink*='myorders']").click();
    await authenicatedPage.locator("tbody").waitFor();
    await expect(authenicatedPage.getByText(createOrder.orderId)).toBeVisible();
    console.log(testOrderData.product);
    console.log(testOrderData.price);
    console.log(testOrderData);

});