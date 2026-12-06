const { Given, When, Then } = require('@cucumber/cucumber')
const { expect } = require("@playwright/test")



Given('Login to Ecommerce application using {string} and {string}', {timeout:10*10000},async function (username, password) {

    const loginPage = this.poManager.getLoginPage();
    await loginPage.gotoApplication();
    await loginPage.validLogin(username, password);
});

When('Add {string} to cart', async function (productName) {
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.searchProductAndAddToCart(productName);
    await this.dashboardPage.goToCart();
});

Then('Verify {string} is displayed in cart', async function (productName) {

    const cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();

});

When('Enter valid details and Place the order', async function () {
    const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(this.orderId);
});

Then('Verify order is present in Order History page', async function () {
    await this.dashboardPage.navigateToOrders();
    const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(this.orderId);
    expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});



Given('Again Login to Ecommerce application using {string} and {string}', {timeout:10*10000},async function (username, password) {

    const loginPage = this.poManager.getLoginPage();
    await loginPage.gotoApplication();
    await loginPage.validLogin(username, password);
});

When('Again Add {string} to cart', async function (productName) {
    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.searchProductAndAddToCart(productName);
    await this.dashboardPage.goToCart();
});

Then('This Time Verify {string} is displayed in cart', async function (productName) {

    const cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();

});

When('Again Enter valid details and Place the order', async function () {
    const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    this.orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(this.orderId);
});

Then('And Verify order is present in Order History page', async function () {
    await this.dashboardPage.navigateToOrders();
    const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(this.orderId);
    expect(this.orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});
