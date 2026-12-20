import { test, expect, request } from '@playwright/test';
const loginPayload = {
    userEmail: "arpitabkeya25@gmail.com",
    userPassword: "test1234"
};
let token: string;
const mockResponse = {
    "data": {
        "_id": "6b18a0eaf1e24e33a3ecac86",
        "orderById": "69a6e0ee415d779f9b5487fe",
        "orderBy": "arpitabkeya25@gmail.com",
        "productOrderedId": "6960eac0c941646b7a8b3e68",
        "productName": "ZARA COAT 3",
        "country": "India",
        "productDescription": "Apple phone",
        "productImage": "https://rahulshettyacademy.com/api/ecom/uploads/productImage_1767959232316.jpeg",
        "orderPrice": "11500",
        "__v": 0
    },
    "message": "Orders fetched for customer Successfully"
}

test.beforeAll(async () => {
    //Login API call to get the token
    const apiContext = await request.newContext();
    const loginResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data: loginPayload
        });

    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
    console.log(token);
});

test('Security Test', async ({ page }) => {
    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);

    await page.goto("https://rahulshettyacademy.com/client");
    expect(page.url()).toContain("https://rahulshettyacademy.com/client/#/dashboard/dash");
    await page.getByRole('button', { name: 'ORDERS' }).click();

    // Network Intercept to capture the request and response with security testing
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b18a0eaf1e24e33a3ecac86', async route =>
        route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6b18a92bf1e24e33a3ecb2a5' }))

    await page.getByRole('button', { name: 'View' }).first().click();
    await expect(page.getByText("You are not authorize to view this order", { exact: true })).toBeVisible();
})