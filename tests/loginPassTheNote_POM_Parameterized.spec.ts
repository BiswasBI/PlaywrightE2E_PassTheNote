import { test, expect } from '@playwright/test';
import { LoginPage } from '../pageObjects/LoginPage';
import dataset from '../Utils/data.json';

for (const data of dataset) {
   test(`playwright login test for ${data.email}`, async ({ page }) => //annonimous function means function not having any name
   {
      test.setTimeout(30000);
      page.setDefaultTimeout(10000);
      page.setDefaultNavigationTimeout(10000);
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await expect(page).toHaveTitle("PassTheNote – Learn Test Automation Without Building Apps | Free Practice Site", { timeout: 10000 });
      await loginPage.validLogin(data.email, data.password);
      await expect(page).toHaveURL("https://www.passthenote.com/app", { timeout: 10000 });
   });
}