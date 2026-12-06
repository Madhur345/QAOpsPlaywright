const { test, expect } = require('@playwright/test');
const { POManager } = require('../pageObjects/POManger');
const {customTest} = require('../utils/FixtureTestData')




customTest("Client App login", async ({ page,placeOrderTestData}) => {

    const poManager = new POManager(page);
    //js file- Login js, DashboardPage
    //const username = "anshika@gmail.com";
    //const password = "Iamking@000"

    
    const loginPage = poManager.getLoginPage();
    await loginPage.gotoApplication();
    await loginPage.validLogin(placeOrderTestData.username, placeOrderTestData.password);
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAndAddToCart(placeOrderTestData.productName);
    await dashboardPage.goToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(placeOrderTestData.productName);
    await cartPage.Checkout();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    const orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(orderId);
    await dashboardPage.navigateToOrders();
    const ordersHistoryPage = poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(orderId);
    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();




});

