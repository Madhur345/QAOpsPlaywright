const { test, expect } = require("@playwright/test")



test("Client App Test Using Specific Locator", async ({ page }) => {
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
    await page.getByPlaceholder("email@example.com").fill(userName);
    await page.getByPlaceholder("enter your passsword").fill(passWord);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForLoadState('networkidle');
    await products.first().waitFor();
    await products.filter({ hasText: 'ADIDAS ORIGINAL' }).getByRole('button', { name: 'Add To Cart' }).click();
    await page.getByRole("listitem").getByRole('button', { name: 'Cart' }).click();
    await page.locator("div li").first().waitFor();
    await expect(page.getByText("ADIDAS ORIGINAL")).toBeVisible();
    await page.getByText("Checkout").click();
    await page.getByPlaceholder("Select Country").pressSequentially("Ind", { delay: 100 });
    await page.getByRole('button', { name: 'India'}).nth(1).click();
    await page.getByText("Place Order").click();
    await expect(page.getByText("Thankyou for the order.")).toBeVisible();

    const orderIdText = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    const orderId = orderIdText.replace(/\|/g, "").trim();
    console.log("Order Id for order is :" + orderId)
    await page.getByRole('button', { name: 'ORDERS' }).click();
    await page.locator("tbody").waitFor();
    const rows = page.locator("tbody tr");
    await page.locator("tbody tr").filter({ hasText: orderId }).getByRole('button', { name: 'View' }).click();

    //await page.pause();
})