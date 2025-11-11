import { test } from '@playwright/test';
import { LoginPage } from '../page-objects/login.page';
import { DashboardPage } from '../page-objects/dashboard.page';
import { credentials } from '../data/credentials';

test('Авторизация волонтера', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await loginPage.goto();
  await loginPage.acceptCookies();
  await loginPage.fillCredentials(credentials.volunteer.email, credentials.volunteer.password);
  await loginPage.submit();
  await dashboardPage.assertLoaded();
});
