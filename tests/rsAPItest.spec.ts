import { test, expect, request } from '@playwright/test';

const loginPayload = {
    userEmail: "arpitabkeya25@gmail.com",
    userPassword: "test1234"
};
const orderPayload = { orders: [{ country: "Antarctica", productOrderedId: "6960eac0c941646b7a8b3e68" }] }
let token: string;
let orderid: any;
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

    //Order API call to create an order
    const orderResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
        {
            data: orderPayload,
            headers: {
                'Authorization': token,
                'Content-Type': 'application/json'
            }
        });
    const orderResponseJson = await orderResponse.json();
    const orderid = orderResponseJson.orders[0];

});

test('playwright test: End to End scenario', async ({ page }) => //annonimous function means function not having any name
{
    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);

    await page.goto("https://rahulshettyacademy.com/client");
    expect(page.url()).toContain("https://rahulshettyacademy.com/client/#/dashboard/dash");
    await page.getByRole('button', { name: 'ORDERS' }).click();
    

    // Find the row containing the specific Order ID
    const orderRow = page.locator('tr').filter({
        hasText: orderid
    });

    // Click the View button within that row
    await orderRow.getByRole('button', { name: 'View' }).click();
    await expect(page.getByText(orderid, { exact: true })).toBeVisible();
});