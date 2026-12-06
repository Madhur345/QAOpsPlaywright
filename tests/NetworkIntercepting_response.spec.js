const { test, expect, request } = require("@playwright/test");
const APIUtils = require("../utils/APIUtils.js")


const loginPayload = {
    userEmail: "madhur5vishal@gmail.com",
    userPassword: "9206384048@Pooh"
};
const createOrderPayload = {
    orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }]
};

const fakeGetOrderResponse = { data: [], message: "No Orders" }

let response;
test.beforeAll(async () => {

    const apiContext = await request.newContext();
    const apiUtils = new APIUtils(apiContext, loginPayload)
    response = await apiUtils.createOrder(createOrderPayload);





});



test("Client App Test", async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, response.token)

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.route('**/*.{jpg,png,jpeg}', route => route.abort());

    //await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/6a62eee785b8849b4909053d",
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await page.request.fetch(route.request());
            //let body = JSON.stringify(fakeGetOrderResponse);
            /*  await route.fulfill(
                  {
                      response,
                      body,
                  });*/

            await route.fulfill({
                response,
                json: fakeGetOrderResponse
            });
            // interecepting response - API response -{playwright fake response} - browser
        });
    await page.locator("button[routerlink*='myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await page.locator(".mt-4.ng-star-inserted").textContent());
    await expect(page.locator(".mt-4.ng-star-inserted")).toContainText("You have No Orders to show at this time.");

});