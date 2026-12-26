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

  test('age 18 is eligible', async ({ page }) => {
    await page.getByLabel('Patient initials').fill('AB');
    await page.getByLabel('Age').fill('18');
    await page.getByLabel('Consent signed').selectOption('Yes');
    await page.getByRole('button', { name: 'Screen patient' }).click();
    await expect(page.getByText('P001 is eligible')).toBeVisible();
  });

  test('age 17 is not eligible', async ({ page }) => {
    await page.getByLabel('Patient initials').fill('AB');
    await page.getByLabel('Age').fill('17');
    await page.getByLabel('Consent signed').selectOption('Yes');
    await page.getByRole('button', { name: 'Screen patient' }).click();
    await expect(page.getByText('P001 failed screening')).toBeVisible();
  });

  test('age 65 is eligible', async ({ page }) => {
    await page.getByLabel('Patient initials').fill('AB');
    await page.getByLabel('Age').fill('65');
    await page.getByLabel('Consent signed').selectOption('Yes');
    await page.getByRole('button', { name: 'Screen patient' }).click();
    await expect(page.getByText('P001 is eligible')).toBeVisible();
  });

  test('age 66 is not eligible', async ({ page }) => {
    await page.getByLabel('Patient initials').fill('AB');
    await page.getByLabel('Age').fill('66');
    await page.getByLabel('Consent signed').selectOption('Yes');
    await page.getByRole('button', { name: 'Screen patient' }).click();
    await expect(page.getByText('P001 failed screening')).toBeVisible();
  });

    test('screen-failed patient cannot be randomized', async ({ page }) => {
    await page.getByLabel('Patient initials').fill('AB');
    await page.getByLabel('Age').fill('17');
    await page.getByLabel('Consent signed').selectOption('Yes');
    await page.getByRole('button', { name: 'Screen patient' }).click();
    await expect(page.getByText('P001 failed screening')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Randomize' })).toHaveCount(0);
  });
});