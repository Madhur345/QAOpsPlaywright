const { test, expect, request } = require("@playwright/test");

const apiUrl = "https://rahulshettyacademy.com/api/ecom/auth/login";
const createOrderApiUrl = "https://rahulshettyacademy.com/api/ecom/order/create-order";
let loginToken;
let orderId;
const actualCountryText = "Cuba";
const loginPayload = {
    userEmail: "madhur5vishal@gmail.com",
    userPassword: "9206384048@Pooh"
};
const createOrderPayload = {
    orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]
};

test.beforeAll(async () => {

    const apiContext = await request.newContext();

    const loginResponse = await apiContext.post(apiUrl, {
        data: loginPayload
    });

    expect(loginResponse.ok()).toBeTruthy();
    const responseJson = await loginResponse.json();
    loginToken = responseJson.token;
    const responseBody = responseJson.body;
    console.log(loginToken)
    console.log(responseBody)

    const createOrderIdResponse = await apiContext.post(createOrderApiUrl,{
        data: createOrderPayload,
        headers:{
            'Authorization' : loginToken,
            'Content-Type': 'application/json'

        }
    }); 

    expect(createOrderIdResponse.ok()).toBeTruthy();
    const  createOrderIdResponseJson = await createOrderIdResponse.json();
    orderId = createOrderIdResponseJson.orders[0];

});

/*test.beforeEach(async () => {



}





)*/

test("Client App Test", async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, loginToken)
    
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    const rowsCount = await rows.count();
    for (let i = 0; i < rowsCount; ++i) {
        const orderIdText = await rows.locator("th").nth(i).textContent();
        if (orderId.includes(orderIdText)) {
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
    const orderNumber = await page.locator(".col-text").textContent();
    const itemName = page.locator("div .title");
    const emailAdress = page.locator("div .text").first();
    const countryName = await page.locator("div .text").last().textContent();

    expect(orderId.includes(orderNumber)).toBeTruthy();
    const actualCountryName = countryName.split("-");
    const desiredCountryName = actualCountryName[1].trim();
    //const countryName= page.locator("div .text").last().textContent();
    //await expect (countryName).toContainText(contryText);
    //await expect (countryName).toHaveText(new RegExp(contryText));
    expect (actualCountryText).toBe(desiredCountryName);
    await page.pause();
});