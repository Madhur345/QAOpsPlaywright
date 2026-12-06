const { test, expect, request } = require("@playwright/test");
const APIUtils = require("../utils/APIUtils.js")


const actualCountryText = "Cuba";
const loginPayload = {
    userEmail: "madhur5vishal@gmail.com",
    userPassword: "9206384048@Pooh"
};
const createOrderPayload = {
    orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]
};

let response;
test.beforeAll(async () => {

    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext,loginPayload)
    response = await apiUtils.createOrder(createOrderPayload);
     
    

    

});



test("Client App Test", async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, response.token)
    
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    const rowsCount = await rows.count();
    for (let i = 0; i < rowsCount; ++i) {
        const orderIdText = await rows.locator("th").nth(i).textContent();
        if (response.orderId.includes(orderIdText)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderNumber = await page.locator(".col-text").textContent();
    const itemName = page.locator("div .title");
    const emailAdress = page.locator("div .text").first();
    const countryName = await page.locator("div .text").last().textContent();

    expect(response.orderId.includes(orderNumber)).toBeTruthy();
    const actualCountryName = countryName.split("-");
    const desiredCountryName = actualCountryName[1].trim();
    //const countryName= page.locator("div .text").last().textContent();
    //await expect (countryName).toContainText(contryText);
    //await expect (countryName).toHaveText(new RegExp(contryText));
    expect (actualCountryText).toBe(desiredCountryName);
    await page.pause();
});