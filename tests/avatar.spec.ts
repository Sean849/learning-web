import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

const INDEX_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('Avatar', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(INDEX_URL);
  });

  test('SS avatar has aria-label="Sean Silverio"', async ({ page }) => {
    await expect(page.locator('[aria-label="Sean Silverio"]')).toBeVisible();
  });

  test('JD avatar has aria-label="Jane Doe"', async ({ page }) => {
    await expect(page.locator('[aria-label="Jane Doe"]')).toBeVisible();
  });

  test('group avatar has the full aria-label describing all members including overflow', async ({ page }) => {
    const group = page.locator('section[aria-labelledby="heading-avatar"] div[aria-label]');
    await expect(group).toHaveAttribute('aria-label', /Sean Silverio.*Jane Doe.*Carlos Reyes.*2/);
  });

  test('individual avatar spans inside the group have aria-hidden="true"', async ({ page }) => {
    const group = page.locator('section[aria-labelledby="heading-avatar"] div[aria-label]');
    await expect(group.locator('[aria-hidden="true"]')).toHaveCount(4);
  });

  test('overflow indicator "+2" is visible', async ({ page }) => {
    await expect(page.locator('span[aria-hidden="true"]:has-text("+2")')).toBeVisible();
  });
});
