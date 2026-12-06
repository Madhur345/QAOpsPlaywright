class APIUtils {

    constructor(apiContext, loginPayload) {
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

    async createOrder(createOrderPayload) {
        let response = {};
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
        response.orderId =orderId;
        return response;
    }
}

module.exports = APIUtils;