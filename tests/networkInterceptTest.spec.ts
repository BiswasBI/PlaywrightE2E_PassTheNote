import { test, expect, request } from '@playwright/test';

const mockResponse = { "data": [], "message": "No Orders" };
const loginPayload = {
    userEmail: "arpitabkeya25@gmail.com",
    userPassword: "test1234"
};
const orderPayload = { orders: [{ country: "Antarctica", productOrderedId: "6960eac0c941646b7a8b3e68" }] }
let token: string;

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

test('Network Intercept Test', async ({ page }) => {
    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);

    await page.goto("https://rahulshettyacademy.com/client");
    expect(page.url()).toContain("https://rahulshettyacademy.com/client/#/dashboard/dash");


    // Intercept the network request for orders and provide a fake response
    await page.route('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*', async route => {
        const response = await route.fetch();
        await route.fulfill({ response, json: mockResponse });
    });

    await page.getByRole('button', { name: 'ORDERS' }).click();
    await page.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*');
    await expect(
        page.getByText('You have No Orders to show at this time.', { exact: false })
    ).toBeVisible();

});