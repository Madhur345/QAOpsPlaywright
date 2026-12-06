import {expect , type Locator ,type Page} from '@playwright/test'

let message1 : string = "Hello";

message1 = "Vishal";

console.log(message1)

let age1 : number = 20;

console.log(age1)

let isActive1 : boolean = true;

console.log(isActive1)

let numbers1 : number[] = [1,4,5];

console.log(numbers1)

let data : any = 1;    // If we don't know data type we can define it as any to accept any datatype
data ="Rahul";


function add(a:number,b:number) : number
{

    return a+b;
}

class CartPage {
 page:Page;
 cartProducts:Locator;
 productsText:Locator;
 cart:Locator;
 orders:Locator;
 checkout:Locator

    constructor(page:any) {
        this.page = page;
        this.cartProducts = page.locator("div li").first();
        this.productsText = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");
        this.checkout = page.locator("text=Checkout");

    }

    async VerifyProductIsDisplayed(productName:string) {

        await this.cartProducts.waitFor();
        const bool = await this.getProductLocator(productName).isVisible();
        expect(bool).toBeTruthy();

    }

    async Checkout() {
        await this.checkout.click();
    }

    getProductLocator(productName:string) {
        return this.page.locator("h3:has-text('" + productName + "')");
    }

}
