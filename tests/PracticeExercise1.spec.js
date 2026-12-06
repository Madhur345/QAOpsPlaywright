const {test,expect} = require("@playwright/test")


test("Practice test", async ({page}) =>
{
const userName = page.locator("[type='email']");
const passWord = page.locator("#userPassword");
const signIn = page.locator("#login");
const cardTitle = page.locator(".card-body b");

await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
await userName.fill("madhur5vishal@gmail.com");
await passWord.fill("9206384048@Pooh");
await signIn.click();
//const firstTitle = await cardTitle.first().textContent();
//console.log(firstTitle);
//await page.waitForLoadState("networkidle"); // some timne flaky , if doesn't work then you can use waitFor() to wait for particular element
await cardTitle.first().waitFor();
const allTitles = await cardTitle.allTextContents();
console.log(allTitles);
})