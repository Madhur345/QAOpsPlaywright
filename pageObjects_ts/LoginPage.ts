import { expect, type Page, type Locator } from '@playwright/test';

export class LoginPage {

    page: Page;
    userName: Locator;
    passWord: Locator;
    loginBtn: Locator;

    constructor(page: Page) {

        this.page = page;
        this.userName = page.locator("#userEmail");
        this.passWord = page.locator("#userPassword");
        this.loginBtn = page.locator("[type='submit']")

    }


    async gotoApplication() {

        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    }

    async validLogin(username: string, password: string) {
        await this.userName.fill(username);
        await this.passWord.fill(password);
        await this.loginBtn.click();
        await this.page.waitForLoadState('networkidle');

    }
}



