import { Page, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.page.getByPlaceholder('Username').fill(username);
    await this.page.getByPlaceholder('Password').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }

  async expectLoginSuccessful() {
    await expect(this.page).toHaveURL('/inventory.html');
  }

  async expectErrorMessage(message: string) {
    await expect(this.page.locator('[data-test="error"]')).toHaveText(message);
  }
}
