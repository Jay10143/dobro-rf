import { Page, Locator, expect, test } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly cookiesBanner: Locator;
  readonly acceptCookiesButton: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // this.cookiesBanner = page.locator('div[role="dialog"]').filter({ hasText: 'cookies' }).first();

    this.cookiesBanner = page.locator('[id="__next"] div').filter({ hasText: 'Мы используем cookies' });
    this.acceptCookiesButton = page.getByRole('button', { name: 'Принять' });
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.getByRole('button', { name: 'Войти' });
  }

  async goto(): Promise<void> {
    await test.step('Открыть страницу логина', async () => {
      await this.page.goto('login?__target_path=/dashboard');
    });
  }

  async acceptCookies(): Promise<void> {
    await test.step('Принять cookies', async () => {
      // Ждем пока баннер станет видимым
      await expect(this.cookiesBanner).toBeVisible({ timeout: 5000 });
      // Проверяем что кнопка "Принять" доступна
      await expect(this.acceptCookiesButton).toBeEnabled();
      // Кликаем только по кнопке, без клика по баннеру
      await this.acceptCookiesButton.click();
      // Ждем пока баннер исчезнет
      await expect(this.cookiesBanner).toBeHidden();
    });
  }

  async fillCredentials(username: string, password: string): Promise<void> {
    await test.step('Ввести учетные данные', async () => {
      await this.usernameInput.click();
      await this.usernameInput.fill(username);
      await this.passwordInput.click();
      await this.passwordInput.fill(password);
    });
  }

  async submit(): Promise<void> {
    await test.step('Нажать кнопку входа', async () => {
      await this.loginButton.click();
    });
  }
}
