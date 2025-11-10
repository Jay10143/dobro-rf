import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly profileLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.profileLink = page.getByRole('link', { name: 'Перейти в профиль волонтёра' });
  }

  async assertLoaded(): Promise<void> {
    await expect(this.page).toHaveURL('dashboard/requests');
    await expect(this.profileLink).toBeVisible({ timeout: 15000 });
  }
}
