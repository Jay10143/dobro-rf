import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/login.page';
import { DashboardPage } from '../page-objects/dashboard.page';

test('volunteer authorization', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.goto();
  await loginPage.acceptCookies();
  await loginPage.fillCredentials('test.volunteer@yopmail.com', 'Dobro123!');
  await loginPage.submit();

  await dashboardPage.assertLoaded();
});
