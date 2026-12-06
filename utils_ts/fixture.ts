const base = require("@playwright/test");
const { request } = require("@playwright/test");

const APIUtils = require("./APIUtils.js");

const loginPayload = {
    userEmail: "madhur5vishal@gmail.com",
    userPassword: "9206384048@Pooh"
};
const createOrderPayload = {
    orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }]
};

exports.customTest = base.test.extend({

    authenicatedPage: async ({ browser }, use) => {

        const context = await browser.newContext();
        const page = await context.newPage();
        const userName = "madhur5vishal@gmail.com";
        const passWord = "9206384048@Pooh";
        const userNameLocator = "#userEmail"
        const passWordLocator = "#userPassword";
        const loginBtnLocator = "[type='submit']";

        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        await page.locator(userNameLocator).fill(userName);
        await page.locator(passWordLocator).fill(passWord);
        await page.locator(loginBtnLocator).click();
        await page.waitForLoadState('networkidle');

        await use(page);
        context.close();


    },
    createOrder: async ({ }, use) => {

        const apiContext = await request.newContext();
        const apiUtils = new APIUtils(apiContext, loginPayload)
        const response = await apiUtils.createOrder(createOrderPayload);

        await use(response);
        apiContext.dispose();

    },
    testOrderData: {
        product: "Addidas Orginial",
        price : " 5000"
    }
});





