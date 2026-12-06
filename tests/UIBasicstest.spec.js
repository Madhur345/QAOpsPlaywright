const {test,expect} = require('@playwright/test');


test('First Browser Playwright Test', async ({browser})=>
{
    // playwright code - Since javascript is asyncronos, we need to use await commant to excute them in order else everthing tries to execute simultyonsly
//chrome with plugins/cookies
const context = await browser.newContext();
const page = await context.newPage();
const userName = page.locator("#username");
const passWord = page.locator("[type='password']");
const signIn = page.locator("#signInBtn");
const cardTittle = page.locator(".card-body a");

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
await userName.fill("Vishal Madhur");
await passWord.fill("testing");
await signIn.click();
console.log(await page.locator("[style*='block']").textContent());
await expect(page.locator("[style*='block']")).toContainText("Incorrect");
await userName.fill(" ");
await passWord.fill(" ");
await userName.fill("rahulshettyacademy");
await passWord.fill("Learning@830$3mK2");
await signIn.click();
console.log(await cardTittle.first().textContent());
console.log(await cardTittle.nth(1).textContent());
const cardTitles = await cardTittle.allTextContents(); // IF autoawaiting element/method is not used before, it will result empty array because page is not loaded by that time
console.log(cardTitles)
})

test('First Playwright Test', async ({page})=>
{

await page.goto("https://google.com/");
console.log(await page.title());
await expect(page).toHaveTitle("Google");
})

test('UI Controls', async ({page})=>
{
    // playwright code - Since javascript is asyncronos, we need to use await commant to excute them in order else everthing tries to execute simultyonsly
//chrome with plugins/cookies

const userName = page.locator("#username");
const passWord = page.locator("[type='password']");
const signIn = page.locator("#signInBtn");
const cardTittle = page.locator(".card-body a");
const radioButton = page.locator(".checkmark");
const popUpOkButton = page.locator("#okayBtn");
const dropDown = page.locator("select.form-control");
const checkBox = page.locator("[type='checkbox']");
const blinkingLink = page.locator("[href*='documents-request']");

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
await userName.fill("Vishal Madhur");
await passWord.fill("testing");
await dropDown.selectOption("consult");
await radioButton.last().click();
await popUpOkButton.click();
console.log(await radioButton.last().isChecked());
await expect(radioButton.last()).toBeChecked();
await checkBox.click();
await expect(checkBox).toBeChecked();
await checkBox.uncheck();
expect(await checkBox.isChecked()).toBeFalsy();
await expect(blinkingLink).toHaveAttribute("class","blinkingText");



//await page.pause();
})

test('Child Window', async ({browser})=>
{
    // playwright code - Since javascript is asyncronos, we need to use await commant to excute them in order else everthing tries to execute simultyonsly
//chrome with plugins/cookies

const context = await browser.newContext();
const page = await context.newPage();
const userName = page.locator("#username");
const blinkingLink = page.locator("[href*='documents-request']");
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
await expect(blinkingLink).toHaveAttribute("class","blinkingText");
const [newPage] = await Promise.all([context.waitForEvent('page'),blinkingLink.click()]);
//const [newPage,newPage2] = await Promise.all([context.waitForEvent('page'),blinkingLink.click()]);
//newPage2.blinkingLink.click();
const text = await newPage.locator(".red").textContent();
const textArray = text.split("@");
const domainText = textArray[1].split(" ");
const domain = domainText[0];
console.log(domain)
await userName.fill(domain);
const userNameText = await userName.inputValue();
console.log(userNameText);
//await page.pause();





//await page.pause();
})