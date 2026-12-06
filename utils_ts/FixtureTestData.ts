
import {test as baseTest} from '@playwright/test';

interface PlaceOrderTestData {
    username: string;
    password: string;
    productName: string;
}
export const customTest = baseTest.extend<{ placeOrderTestData:PlaceOrderTestData}>
    ({
    placeOrderTestData: {

        username: "madhur5vishal@gmail.com",
        password: "9206384048@Pooh",
        productName: "ZARA COAT 3"


    }


})