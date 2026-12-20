import { Locator, Page } from '@playwright/test';

export class LoginPage {
    signInButton: Locator;
    email: Locator;
    password: Locator;
    page: Page;

    constructor(page: Page) {
        this.page=page;

        this.email = page.getByLabel('Email');

        this.password = page.getByLabel('Password');

        this.signInButton = page.getByRole('button', { name: 'Sign In' });

    }

    async goto(){
        await this.page.goto("https://www.passthenote.com/auth/login");
    }
    async validLogin(email: string, password: string) {
        await this.email.fill(email);

        await this.password.fill(password);

        await this.signInButton.click();
    }
}