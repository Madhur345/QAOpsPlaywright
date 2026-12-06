const { test, expect } = require("@playwright/test")


test("Timeout Test - Step level - Assertion Level", async ({ page }) => {
    const slowExpect = expect.configure({ timeout: 9000 });
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Employed").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("PasswordVishal");
    await page.getByRole("button", { name: 'Submit' }).click();
    // default timeout is 5 sec for expect assertion // steplevel override
    await expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({ timeout: 10000 });
    await page.getByRole("link", { name: 'Shop' }).click();
    // Now use slowExpect in all your class to for all assertions for test level assertions
    await slowExpect(page.locator(".my-4").first()).toHaveText("Shop");
    await page.locator("app-card").filter({ hasText: "Nokia Edge" }).getByRole("button").click();
    await page.pause();
});

test("Timeout Test - Test Level - Assertion level", async ({ page }) => {
    const slowExpect = expect.configure({ timeout: 9000 });
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Employed").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("PasswordVishal");
    await page.getByRole("button", { name: 'Submit' }).click();
    // Now use slowExpect in all your class to for all assertions for test level assertions
    await slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
    await page.getByRole("link", { name: 'Shop' }).click();
    await slowExpect(page.locator(".my-4").first()).toHaveText("Shop");
    await page.locator("app-card").filter({ hasText: "Nokia Edge" }).getByRole("button").click();
    await page.pause();
});

test("Timeout Test - Test Level & Action level", async ({ page }) => {ebber 

    // Remember - Global level < Test level <step level
    test.setTimeout(60*1000); // It overwrite the global time out which says test should finish in 30 seconds
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Employed").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("PasswordVishal");
    await page.getByRole("button", { name: 'Submit' }).click();
    // Now use slowExpect in all your class to for all assertions for test level assertions
    await slowExpect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible();
    // For action also it unnecessary wait for 60000/30000 even we know 7 sec is senough so use the action timeout in config file which will apply for every action
    await page.getByRole("link", { name: 'Shop' }).click();
    await slowExpect(page.locator(".my-4").first()).toHaveText("Shop");
    // override the action time out like assertion timeout
    await page.locator("app-card").filter({ hasText: "Nokia Edge" }).getByRole("button").click({timeout:15000});
    await page.pause();
});