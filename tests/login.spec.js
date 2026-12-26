const { test, expect } = require('@playwright/test');
const path = require('path');
const { pathToFileURL } = require('url');
const { LoginPage } = require('../pages/LoginPage');

test.beforeEach(async ({ page }) => {
  await page.goto(pathToFileURL(path.resolve('trial-practice-app.html')).href);
});

test.describe('Login', () => {
  test('valid login opens the app', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('tester', 'Test@123');
    await expect(page.getByRole('heading', { name: 'Patient screening' })).toBeVisible();
  });

  test('wrong password shows an error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('tester', 'abc');
    await expect(page.getByText('Invalid username or password')).toBeVisible();
  });
});

test.describe('Screening', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('tester', 'Test@123');
  });

  const ageCases = [
    { age: '17', message: 'P001 failed screening' },
    { age: '18', message: 'P001 is eligible' },
    { age: '65', message: 'P001 is eligible' },
    { age: '66', message: 'P001 failed screening' },
      { age: '30', message: 'P001 is eligible' },
  ];

  for (const { age, message } of ageCases) {
    test(`age ${age} shows: ${message}`, async ({ page }) => {
      await page.getByLabel('Patient initials').fill('AB');
      await page.getByLabel('Age').fill(age);
      await page.getByLabel('Consent signed').selectOption('Yes');
      await page.getByRole('button', { name: 'Screen patient' }).click();
      await expect(page.getByText(message)).toBeVisible();
    });
  }

  test('screen-failed patient cannot be randomized', async ({ page }) => {
    await page.getByLabel('Patient initials').fill('AB');
    await page.getByLabel('Age').fill('17');
    await page.getByLabel('Consent signed').selectOption('Yes');
    await page.getByRole('button', { name: 'Screen patient' }).click();
    await expect(page.getByText('P001 failed screening')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Randomize' })).toHaveCount(0);
  });
});