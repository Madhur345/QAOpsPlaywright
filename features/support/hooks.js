const { Before, BeforeStep, After, AfterStep, BeforeAll, AfterAll, Status } = require('@cucumber/cucumber')
const { chromium } = require('@playwright/test');
const { POManager } = require('../../pageObjects/POManger');

// Run Before Each Scenario
Before(async function () {

    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.poManager = new POManager(this.page);



});

// Run After Each Scenario
After(function () {

    console.log("=====  Scenario Finished ====")

});

// Run Before each step in a scenario
BeforeStep(function () {





});

// Run after each step in a scenario
AfterStep(async function ({ result }) {

    if (result.status === Status.FAILED) {

        const currentDateTime1 = new Date().toDateString();
        const currentDateTime2 = new Date().toISOString();
        const currentDateTime3 = new Date().toLocaleDateString();

        const currentDateTime = new Date()
            .toISOString()
            .replace(/[:.]/g, '-');

        console.log(currentDateTime1)
        console.log(currentDateTime2)
        console.log(currentDateTime3)
        console.log(currentDateTime)

        await this.page.screenshot({
            path: `screenshot_${currentDateTime}.png`,
            fullPage: true
        });
    }

});

// Run once before all scenario
BeforeAll(function () {

    console.log("=====  Starting Suite ====")



});

// Run once  after all scenario
AfterAll(function () {

    console.log("=====  Finishing Suite ====")

});
