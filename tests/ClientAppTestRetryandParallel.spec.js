const { test, expect } = require("@playwright/test")


//test.describe.configure({mode:'parallel'})
test.describe.configure({mode:'serial'})
test("Client App Test - 0", async ({ page }) => {
    const userName = "madhur5vishal@gmail.com";
    const passWord = "9206384048@Pooh";
    const userNameLocator = "#userEmail"
    const passWordLocator = "#userPassword";
    const loginBtnLocator = "[type='submit']";
    const creidtCardInputBox = page.locator("input[type='text']");
    const dropDownCreditCard = page.locator(".input.ddl");
    const products = page.locator(".card-body");
    const productsName = page.locator(".card-body b");
    const desiredProductName = "ZARA COAT 3";
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator(userNameLocator).fill(userName);
    await page.locator(passWordLocator).fill(passWord);
    await page.locator(loginBtnLocator).click();
    await page.waitForLoadState('networkidle');
    await products.first().waitFor();
    const allProductNames = await productsName.allTextContents();
    console.log(allProductNames);
    const count = await products.count();
    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === desiredProductName) {
            await products.nth(i).locator("button.btn.w-10.rounded").click();
            //await products.nth(i).locator("text= Add To Cart").click();
            /*await products.nth(i)
                .getByRole('button', { name: ' Add To Cart' })
                .click();*/
            break;
        }
    }
   
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.getByPlaceholder("Select Country").pressSequentially("Ind", { delay: 100 });
    const dropDown = page.locator(".list-group");
    await dropDown.waitFor();
    const dropDownValues = dropDown.locator("button");
    /*await dropDownValues
        .filter({ hasText: /^ India$/ }) //
        .click();*/
    /*  await dropDown.getByRole('button', {
          name: /India$/
      }).click();*/
    const dropDownValuesCount = await dropDownValues.count();
    for (let i = 0; i < dropDownValuesCount; i++) {
        const dropDownText = await dropDownValues.nth(i).textContent();
        if (dropDownText.trim() === "India") {
            await dropDownValues.nth(i).click();
            break;
        }
    }
   // await page.locator([placeholder='Select Country']).waitFor();
    const contryText = await page.getByPlaceholder("Select Country").inputValue();
    const actualCountryText = contryText.trim();
    console.log("Selected country is : " + contryText)
    const emailText = page.locator("label[type='text']");
    await expect(emailText).toHaveText(userName);
    await creidtCardInputBox.nth(0).fill("");
    await creidtCardInputBox.nth(0).fill("6742 9931 9292 2293");
    await creidtCardInputBox.nth(1).fill("565");
    await creidtCardInputBox.nth(2).fill("Vishal Kumar Madhur");
    const expiryMonthDropDown = dropDownCreditCard.first();
    const expiryDateDropDown = dropDownCreditCard.last();
    await expiryMonthDropDown.selectOption("06");
    await expiryDateDropDown.selectOption("30");
    await page.locator(".action__submit").click();
    expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log("Order Id for order is :" + orderId)
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    const rowsCount = await rows.count();
    for(let i =0; i < rowsCount; ++i){
        const orderIdText = await rows.locator("th").nth(i).textContent();
        if(orderId.includes(orderIdText)){
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
  const orderNumber = await page.locator(".col-text").textContent();
  const itemName = page.locator("div .title");
  const emailAdress = page.locator("div .text").first();
  const countryName= await page.locator("div .text").last().textContent();
  
  expect (orderId.includes(orderNumber)).toBeTruthy();
  await expect (itemName).toHaveText(desiredProductName);
  await expect (emailAdress).toHaveText(userName);
  const actualCountryName= countryName.split("-");
  const desiredCountryName = actualCountryName[1].trim();
//const countryName= page.locator("div .text").last().textContent();
  //await expect (countryName).toContainText(contryText);
  //await expect (countryName).toHaveText(new RegExp(contryText));
  expect (actualCountryText).toBe(desiredCountryName);
  //await page.pause();
})

test("Client App Test -1", async ({ page }) => {
    const userName = "madhur5vishal@gmail.com";
    const passWord = "9206384048@Pooh";
    const userNameLocator = "#userEmail"
    const passWordLocator = "#userPassword";
    const loginBtnLocator = "[type='submit']";
    const creidtCardInputBox = page.locator("input[type='text']");
    const dropDownCreditCard = page.locator(".input.ddl");
    const products = page.locator(".card-body789987s");
    const productsName = page.locator(".card-body b");
    const desiredProductName = "ZARA COAT 3";
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator(userNameLocator).fill(userName);
    await page.locator(passWordLocator).fill(passWord);
    await page.locator(loginBtnLocator).click();
    await page.waitForLoadState('networkidle');
    await products.first().waitFor();
    const allProductNames = await productsName.allTextContents();
    console.log(allProductNames);
    const count = await products.count();
    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === desiredProductName) {
            await products.nth(i).locator("button.btn.w-10.rounded").click();
            //await products.nth(i).locator("text= Add To Cart").click();
            /*await products.nth(i)
                .getByRole('button', { name: ' Add To Cart' })
                .click();*/
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.getByPlaceholder("Select Country").pressSequentially("Ind", { delay: 100 });
    const dropDown = page.locator(".list-group");
    await dropDown.waitFor();
    const dropDownValues = dropDown.locator("button");
    /*await dropDownValues
        .filter({ hasText: /^ India$/ }) //
        .click();*/
    /*  await dropDown.getByRole('button', {
          name: /India$/
      }).click();*/
    const dropDownValuesCount = await dropDownValues.count();
    for (let i = 0; i < dropDownValuesCount; i++) {
        const dropDownText = await dropDownValues.nth(i).textContent();
        if (dropDownText.trim() === "India") {
            await dropDownValues.nth(i).click();
            break;
        }
    }
   // await page.locator([placeholder='Select Country']).waitFor();
    const contryText = await page.getByPlaceholder("Select Country").inputValue();
    const actualCountryText = contryText.trim();
    console.log("Selected country is : " + contryText)
    const emailText = page.locator("label[type='text']");
    await expect(emailText).toHaveText(userName);
    await creidtCardInputBox.nth(0).fill("");
    await creidtCardInputBox.nth(0).fill("6742 9931 9292 2293");
    await creidtCardInputBox.nth(1).fill("565");
    await creidtCardInputBox.nth(2).fill("Vishal Kumar Madhur");
    const expiryMonthDropDown = dropDownCreditCard.first();
    const expiryDateDropDown = dropDownCreditCard.last();
    await expiryMonthDropDown.selectOption("06");
    await expiryDateDropDown.selectOption("30");
    await page.locator(".action__submit").click();
    expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log("Order Id for order is :" + orderId)
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    const rowsCount = await rows.count();
    for(let i =0; i < rowsCount; ++i){
        const orderIdText = await rows.locator("th").nth(i).textContent();
        if(orderId.includes(orderIdText)){
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
  const orderNumber = await page.locator(".col-text").textContent();
  const itemName = page.locator("div .title");
  const emailAdress = page.locator("div .text").first();
  const countryName= await page.locator("div .text").last().textContent();
  
  expect (orderId.includes(orderNumber)).toBeTruthy();
  await expect (itemName).toHaveText(desiredProductName);
  await expect (emailAdress).toHaveText(userName);
  const actualCountryName= countryName.split("-");
  const desiredCountryName = actualCountryName[1].trim();
//const countryName= page.locator("div .text").last().textContent();
  //await expect (countryName).toContainText(contryText);
  //await expect (countryName).toHaveText(new RegExp(contryText));
  expect (actualCountryText).toBe(desiredCountryName);
  //await page.pause();
})


test("Client App Test-2", async ({ page }) => {
    const userName = "madhur5vishal@gmail.com";
    const passWord = "9206384048@Pooh";
    const userNameLocator = "#userEmail"
    const passWordLocator = "#userPassword";
    const loginBtnLocator = "[type='submit']";
    const creidtCardInputBox = page.locator("input[type='text']");
    const dropDownCreditCard = page.locator(".input.ddl");
    const products = page.locator(".card-body");
    const productsName = page.locator(".card-body b");
    const desiredProductName = "ZARA COAT 3";
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator(userNameLocator).fill(userName);
    await page.locator(passWordLocator).fill(passWord);
    await page.locator(loginBtnLocator).click();
    await page.waitForLoadState('networkidle');
    await products.first().waitFor();
    const allProductNames = await productsName.allTextContents();
    console.log(allProductNames);
    const count = await products.count();
    for (let i = 0; i < count; ++i) {
        if (await products.nth(i).locator("b").textContent() === desiredProductName) {
            await products.nth(i).locator("button.btn.w-10.rounded").click();
            //await products.nth(i).locator("text= Add To Cart").click();
            /*await products.nth(i)
                .getByRole('button', { name: ' Add To Cart' })
                .click();*/
            break;
        }
    }
    await page.waitForTimeout(5000);
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.getByPlaceholder("Select Country").pressSequentially("Ind", { delay: 100 });
    const dropDown = page.locator(".list-group");
    await dropDown.waitFor();
    const dropDownValues = dropDown.locator("button");
    /*await dropDownValues
        .filter({ hasText: /^ India$/ }) //
        .click();*/
    /*  await dropDown.getByRole('button', {
          name: /India$/
      }).click();*/
    const dropDownValuesCount = await dropDownValues.count();
    for (let i = 0; i < dropDownValuesCount; i++) {
        const dropDownText = await dropDownValues.nth(i).textContent();
        if (dropDownText.trim() === "India") {
            await dropDownValues.nth(i).click();
            break;
        }
    }
   // await page.locator([placeholder='Select Country']).waitFor();
    const contryText = await page.getByPlaceholder("Select Country").inputValue();
    const actualCountryText = contryText.trim();
    console.log("Selected country is : " + contryText)
    const emailText = page.locator("label[type='text']");
    await expect(emailText).toHaveText(userName);
    await creidtCardInputBox.nth(0).fill("");
    await creidtCardInputBox.nth(0).fill("6742 9931 9292 2293");
    await creidtCardInputBox.nth(1).fill("565");
    await creidtCardInputBox.nth(2).fill("Vishal Kumar Madhur");
    const expiryMonthDropDown = dropDownCreditCard.first();
    const expiryDateDropDown = dropDownCreditCard.last();
    await expiryMonthDropDown.selectOption("06");
    await expiryDateDropDown.selectOption("30");
    await page.locator(".action__submit").click();
    expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log("Order Id for order is :" + orderId)
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    const rowsCount = await rows.count();
    for(let i =0; i < rowsCount; ++i){
        const orderIdText = await rows.locator("th").nth(i).textContent();
        if(orderId.includes(orderIdText)){
            await rows.nth(i).locator("button").first().click();
            break;
        }
    }
  const orderNumber = await page.locator(".col-text").textContent();
  const itemName = page.locator("div .title");
  const emailAdress = page.locator("div .text").first();
  const countryName= await page.locator("div .text").last().textContent();
  
  expect (orderId.includes(orderNumber)).toBeTruthy();
  await expect (itemName).toHaveText(desiredProductName);
  await expect (emailAdress).toHaveText(userName);
  const actualCountryName= countryName.split("-");
  const desiredCountryName = actualCountryName[1].trim();
//const countryName= page.locator("div .text").last().textContent();
  //await expect (countryName).toContainText(contryText);
  //await expect (countryName).toHaveText(new RegExp(contryText));
  expect (actualCountryText).toBe(desiredCountryName);
  //await page.pause();
})