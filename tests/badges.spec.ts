import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

const INDEX_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('Badges', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(INDEX_URL);
  });

  test('all five text badge variants are rendered', async ({ page }) => {
    await expect(
      page.locator('section[aria-labelledby="heading-badges"] span.rounded-full:has-text("Default")')
    ).toBeVisible();
    await expect(
      page.locator('section[aria-labelledby="heading-badges"] span.rounded-full:has-text("Info")')
    ).toBeVisible();
    await expect(
      page.locator('section[aria-labelledby="heading-badges"] span.rounded-full:has-text("Success")')
    ).toBeVisible();
    await expect(
      page.locator('section[aria-labelledby="heading-badges"] span.rounded-full:has-text("Warning")')
    ).toBeVisible();
    await expect(
      page.locator('section[aria-labelledby="heading-badges"] span.rounded-full:has-text("Error")')
    ).toBeVisible();
  });

  test('each text badge displays the correct label', async ({ page }) => {
    await expect(
      page.locator('section[aria-labelledby="heading-badges"] span.rounded-full:has-text("Default")')
    ).toHaveText('Default');
    await expect(
      page.locator('section[aria-labelledby="heading-badges"] span.rounded-full:has-text("Info")')
    ).toHaveText('Info');
    await expect(
      page.locator('section[aria-labelledby="heading-badges"] span.rounded-full:has-text("Success")')
    ).toHaveText('Success');
    await expect(
      page.locator('section[aria-labelledby="heading-badges"] span.rounded-full:has-text("Warning")')
    ).toHaveText('Warning');
    await expect(
      page.locator('section[aria-labelledby="heading-badges"] span.rounded-full:has-text("Error")')
    ).toHaveText('Error');
  });

  test('active dot indicator has aria-label="Status: active"', async ({ page }) => {
    await expect(page.locator('[aria-label="Status: active"]')).toBeVisible();
  });

  test('offline dot indicator has aria-label="Status: offline"', async ({ page }) => {
    await expect(page.locator('[aria-label="Status: offline"]')).toBeVisible();
  });

  test('dot indicator inner circles have aria-hidden="true"', async ({ page }) => {
    await expect(
      page.locator('[aria-label="Status: active"] span[aria-hidden="true"]')
    ).toHaveAttribute('aria-hidden', 'true');
    await expect(
      page.locator('[aria-label="Status: offline"] span[aria-hidden="true"]')
    ).toHaveAttribute('aria-hidden', 'true');
  });

  test('count badge has aria-label="12 notifications" and displays the text "12"', async ({ page }) => {
    const countBadge = page.locator('[aria-label="12 notifications"]');
    await expect(countBadge).toBeVisible();
    await expect(countBadge).toHaveText('12');
  });
});