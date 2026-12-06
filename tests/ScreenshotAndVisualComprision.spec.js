const {test,expect} = require("@playwright/test")



test("Screenshot & Visual Comprision Test", async({page}) =>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible(); // To assert/verify is element is visible on page
    await page.locator("#displayed-text").screenshot({path : 'partialScreenshot.png'});
    page.on('dialog', dialog => dialog.accept());
    await page.locator("#hide-textbox").click();
    await page.screenshot({path : 'screenshot.png'});
    await expect(page.locator("#displayed-text")).toBeHidden();  // To assert/verify is element is visible on page
    //page.on('dialog',dialog => dialog.accept()); // to accept the dialog/alert/java popup
    // page.on('dialog',dialog => dialog.dismiss()); // to dismiss the dialog/alert/java popup
    //await page.pause();
    await page.locator("#confirmbtn").click();
    await page.locator("#mousehover").hover(); // to mouse over on element
    // Frame handling
    const framePage = page.frameLocator("#courses-iframe");
    await framePage.locator("li a[href='lifetime-access']:visible").click();
    const testCheck = await framePage.locator(".text h2").textContent();
    console.log(testCheck.split(" ")[1])

});

test("Visual Testing", async({page}) =>{

    await page.goto("https://google.com/");
    await page.waitForTimeout(12000);
    expect(await page.screenshot()).toMatchSnapshot('landing.png');

});