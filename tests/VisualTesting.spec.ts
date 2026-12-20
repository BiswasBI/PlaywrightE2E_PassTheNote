import { test, expect } from '@playwright/test';


test('playwright test: Visual Testing1', async ({ page }) => //annonimous function means function not having any name
{
   test.setTimeout(30000);
   page.setDefaultTimeout(10000);
   page.setDefaultNavigationTimeout(10000);
   const products = page.locator('[data-testid*="product"]');
   const productTitle = page.locator('[data-testid*="product"] h3');
   const email = "tester@passthenote.com";
   const productName1 = 'Bluetooth Headphones';
   const productName2 = 'Desk Lamp LED';
   await page.goto("https://www.passthenote.com/auth/login");
   console.log(await page.title());
   await expect(page).toHaveTitle("PassTheNote – Learn Test Automation Without Building Apps | Free Practice Site", { timeout: 10000 });

   await page.getByLabel('Email').fill(email);

   await page.getByLabel('Password').fill('Tester@123');

   await page.getByRole('button', { name: 'Sign In' }).click();

   await page.getByText('Applications', { exact: false }).hover();

   await page.getByText('E-Commerce', { exact: false }).click();

   await expect(page).toHaveURL("https://www.passthenote.com/app/products", { timeout: 1000 });
   await page.waitForLoadState('networkidle');
   await productTitle.first().waitFor(); //-it will not work because of multiple elements
   expect(await page.screenshot()).toMatchSnapshot('productsPage.png');

});

test.only('playwright test: Visual Testing2', async ({ page }) => //annonimous function means function not having any name
{
   await page.goto("https://www.passthenote.com/auth/login");
  // await page.waitForLoadState('networkidle');
   expect(await page.screenshot()).toMatchSnapshot('passTheNotLoginPage.png');

});