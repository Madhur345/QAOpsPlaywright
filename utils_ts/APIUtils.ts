import { APIRequestContext } from "@playwright/test";

export class APIUtils {

    apiContext: APIRequestContext;
    loginPayload: string;

    constructor(apiContext: APIRequestContext, loginPayload: string) {
        this.apiContext = apiContext;
        this.loginPayload = loginPayload;

    }


    async getToken() {
        const apiUrl = "https://rahulshettyacademy.com/api/ecom/auth/login";

        const loginResponse = await this.apiContext.post(apiUrl, {
            data: this.loginPayload
        });

        const responseJson = await loginResponse.json();
        const loginToken = responseJson.token;
        const responseBody = responseJson.body;
        console.log(loginToken)
        return loginToken;

    }

    async createOrder(createOrderPayload: string) {
        interface OrderResponse {
            token: string;
            orderId: string;
        }

        let response: OrderResponse = {
            token: "",
            orderId: ""
        };
        response.token = await this.getToken();
        const createOrderApiUrl = "https://rahulshettyacademy.com/api/ecom/order/create-order";
        const createOrderIdResponse = await this.apiContext.post(createOrderApiUrl, {
            data: createOrderPayload,
            headers: {
                'Authorization': response.token,
                'Content-Type': 'application/json'

            }
        });

        const createOrderIdResponseJson = await createOrderIdResponse.json();
        const orderId = createOrderIdResponseJson.orders[0];
        response.orderId = orderId;
        return response;
    }
}
