// @ts-check
const { test, expect } = require('@playwright/test');
const { pathToFileURL } = require('node:url');

test.beforeEach(async ({ page }) => {
  await page.goto(pathToFileURL(`${__dirname}/index.html`).href);
});

test('generates a password with the selected length', async ({ page }) => {
  await page.getByRole('radio', { name: '12 characters' }).check();
  await page.getByRole('radio', { name: 'No special characters' }).check();
  await page.getByRole('button', { name: 'Generate password' }).click();

  const password = page.locator('#output-one');
  await expect(password).toHaveText(/^[A-Za-z0-9]{12}$/);
});

test('supports the most common special characters', async ({ page }) => {
  await page.getByRole('radio', { name: 'Most common special characters' }).check();
  await page.getByRole('button', { name: 'Generate password' }).click();

  const password = page.locator('#output-one');
  await expect(password).toHaveText(/^[A-Za-z0-9!@#$%\-*]{8}$/);
});

test('supports any special characters', async ({ page }) => {
  await page.getByRole('radio', { name: 'Any special characters' }).check();
  await page.getByRole('button', { name: 'Generate password' }).click();

  const password = page.locator('#output-one');
  await expect(password).toHaveText(/^[A-Za-z0-9~`!@#$%^&*()_+={}\[\],|:;<>.?\/-]{8}$/);
});
