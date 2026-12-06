const { Given, Then } = require('@cucumber/cucumber')
const { expect } = require("@playwright/test")

Given('a login to Ecommerce2 application with {string} and {string}', async function (username, password) {
    const userName = this.page.locator('#username');
    const passWord = this.page.locator("[type='password']");
    const signIn = this.page.locator("#signInBtn");
    const cardTitles = this.page.locator(".card-body a");
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await this.page.title());
    //css 
    await userName.fill(username);
    await passWord.fill(password);
    await signIn.click();
});

Then('Verify Error message is displayed', async function () {
    await expect(this.page.locator("[style*='block']")).toContainText('Incorrect');
});