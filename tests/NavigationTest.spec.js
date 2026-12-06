const {test} = require("@playwright/test")


test("Navigation test", async ({ page }) => {

    //page.setTimeout(60000)
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/"); // to navigate to Webpage
    await page.goto("https://google.com/");
    await page.goBack();  // To navigate back to previous page
    await page.goForward(); // To navigate to forward page



})