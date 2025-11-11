import { test } from '@playwright/test';
import { LoginPage } from '../page-objects/login.page';
import { DashboardPage } from '../page-objects/dashboard.page';
import { credentials } from '../data/credentials';

test('Авторизация волонтера', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);

  await test.step('Открыть страницу логина', async () => {
    await loginPage.goto();
  });

  await test.step('Принять cookies', async () => {
    await loginPage.acceptCookies();
  });

  await test.step('Ввести учетные данные', async () => {
    await loginPage.fillCredentials(credentials.volunteer.email, credentials.volunteer.password);
  });

  await test.step('Нажать кнопку входа', async () => {
    await loginPage.submit();
  });

  await test.step('Проверить, что дашборд загружен', async () => {
    await dashboardPage.assertLoaded();
  });
});
