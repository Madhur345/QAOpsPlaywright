import { test, expect } from '@playwright/test';
import { POManager } from '../pageObjects_ts/POManger';
import { customTest } from '../utils_ts/FixtureTestData';


import json from '../utils_ts/placeOrderDataSet.json';


//const dataset = JSON.parse(JSON.stringify(json));
const dataset = json;



for(const data of dataset)
{
test(`Client App login for ${data.productName}`, async ({ page }) => {

    const poManager = new POManager(page);
    //js file- Login js, DashboardPage
    //const username = "anshika@gmail.com";
    //const password = "Iamking@000"

    
    const loginPage = poManager.getLoginPage();
    await loginPage.gotoApplication();
    await loginPage.validLogin(data.username, data.password);
    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAndAddToCart(data.productName);
    await dashboardPage.goToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind", "India");
    const orderId:any = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(orderId);
    await dashboardPage.navigateToOrders();
    const ordersHistoryPage = poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(orderId);
    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();




});

}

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
    const orderId:any = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(orderId);
    await dashboardPage.navigateToOrders();
    const ordersHistoryPage = poManager.getOrdersHistoryPage();
    await ordersHistoryPage.searchOrderAndSelect(orderId);
    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();




});

