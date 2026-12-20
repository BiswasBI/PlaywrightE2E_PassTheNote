import { test, expect } from '@playwright/test';

test.describe.configure({mode: 'parallel'}) 

test('parallel testing in a single file - 1', async ({ page }) => {
    test.setTimeout(30000);
    page.setDefaultTimeout(10000);
    page.setDefaultNavigationTimeout(10000);
    const products = page.locator('[data-testid*="product"]');
    const productTitle = page.locator('[data-testid*="product"] h3');
    const email = "tester@passthenote.com";
    const productName = 'Bluetooth Headphones';
    const productName2 = 'Desk Lamp LED';
    await page.goto("https://www.passthenote.com/auth/login");
    console.log(await page.title());
    await expect(page).toHaveTitle("PassTheNote – Learn Test Automation Without Building Apps | Free Practice Site", { timeout: 10000 });

    /*await page.locator('#email').fill(email);
    await page.locator("[type='password']").fill('Tester@123');
    await page.locator("[type='submit']").click();
    await page.locator('text=Applicatio').hover();
    await page.locator('text=E-Commer').click();*/

    await page.getByLabel('Email').fill(email);

    await page.getByLabel('Password').fill('Tester@123');

    await page.getByRole('button', { name: 'Sign In' }).click();

});

test('parallel testing in a single file - 2', async ({ page }) => {
    test.setTimeout(30000);
    page.setDefaultTimeout(10000);
    page.setDefaultNavigationTimeout(10000);
    const products = page.locator('[data-testid*="product"]');
    const productTitle = page.locator('[data-testid*="product"] h3');
    const email = "tester@passthenote.com";
    const productName = 'Bluetooth Headphones';
    const productName2 = 'Desk Lamp LED';
    await page.goto("https://www.passthenote.com/auth/login");
    console.log(await page.title());
    await expect(page).toHaveTitle("PassTheNote – Learn Test Automation Without Building Apps | Free Practice Site", { timeout: 10000 });

    /*await page.locator('#email').fill(email);
    await page.locator("[type='password']").fill('Tester@123');
    await page.locator("[type='submit']").click();
    await page.locator('text=Applicatio').hover();
    await page.locator('text=E-Commer').click();*/

    await page.getByLabel('Email').fill(email);

    await page.getByLabel('Password').fill('Tester@123');

    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.getByText('Applications', { exact: false }).hover();

    await page.getByText('E-Commerce', { exact: false }).click();

    await expect(page).toHaveURL("https://www.passthenote.com/app/products", { timeout: 1000 });

});

test('parallel testing in a single file - 3', async ({ page }) => {
    test.setTimeout(30000);
    page.setDefaultTimeout(10000);
    page.setDefaultNavigationTimeout(10000);
    const products = page.locator('[data-testid*="product"]');
    const productTitle = page.locator('[data-testid*="product"] h3');
    const email = "tester@passthenote.com";
    const productName = 'Bluetooth Headphones';
    const productName2 = 'Desk Lamp LED';
    await page.goto("https://www.passthenote.com/auth/login");
    console.log(await page.title());
    await expect(page).toHaveTitle("PassTheNote – Learn Test Automation Without Building Apps | Free Practice Site", { timeout: 10000 });

    /*await page.locator('#email').fill(email);
    await page.locator("[type='password']").fill('Tester@123');
    await page.locator("[type='submit']").click();
    await page.locator('text=Applicatio').hover();
    await page.locator('text=E-Commer').click();*/

    await page.getByLabel('Email').fill(email);

    await page.getByLabel('Password').fill('Tester@123');

    await page.getByRole('button', { name: 'Sign In' }).click();

    await page.getByText('Applications', { exact: false }).hover();

    await page.getByText('E-Commerce', { exact: false }).click();

    await expect(page).toHaveURL("https://www.passthenote.com/app/products", { timeout: 1000 });

    await page.waitForLoadState('networkidle');
    await productTitle.first().waitFor(); //-it will not work because of multiple elements
    const allTitles = await productTitle.allTextContents(); //- it will not show exceotion if element not loaded because it return an array, just return blank array list
    console.log(allTitles);
    const count = await products.count();
    let addedCount = 0;
    for (let i = 0; i < count; ++i) {
        const text = await productTitle.nth(i).textContent();
        if (text === productName || text === productName2) {
            console.log('product item is matched');
            await products.nth(i).locator("text=Add to Cart").click();
            console.log('product ' + (i + 1) + ' is added to cart');
            addedCount++;
            if (addedCount === 2) {
                break;
            }

        }
    }
    await page.reload(); //due to empty cart page need to refresh
    await page.getByText('Cart', { exact: true }).nth(0).click();
    await page.locator('[data-testid="ptn-cart-item"]').first().waitFor();
    //isVisible() -this method not support wait, so explicitly added wait here
    //only first element is checking loaded or not as all elements are laoded at a time
    const bool = await page.locator('h3:has-text("Bluetooth Headphones")').isVisible();
    expect(bool).toBeTruthy();
});