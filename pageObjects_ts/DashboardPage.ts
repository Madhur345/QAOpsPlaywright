import { expect, type Page, type Locator } from '@playwright/test';

export class DashboardPage {

    products: Locator;
    productsName: Locator;
    cartMenu: Locator;
    orders: Locator;

    constructor(page: Page) {
        this.products = page.locator(".card-body");
        this.productsName = page.locator(".card-body b");
        this.cartMenu = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");

    }

    async searchProductAndAddToCart(productName:string) {
        await this.products.first().waitFor();
        const allProductNames = await this.productsName.allTextContents();
        console.log(allProductNames);
        const count = await this.products.count();
        for (let i = 0; i < count; ++i) {
            if (await this.products.nth(i).locator("b").textContent() === productName) {
                await this.products.nth(i).locator("button.btn.w-10.rounded").waitFor();
                await this.products.nth(i).locator("button.btn.w-10.rounded").click();
                //await products.nth(i).locator("text= Add To Cart").click();
                /*await products.nth(i)
                    .getByRole('button', { name: ' Add To Cart' })
                    .click();*/
                break;
            }
        }


    }


    async goToCart() {
        await this.cartMenu.click();
    }

    async navigateToOrders() {
        await this.orders.click();
    }






}


