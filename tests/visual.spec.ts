import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

const INDEX_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('Visual', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(INDEX_URL);
  });

  test('Buttons section matches baseline', async ({ page }) => {
    await expect(page.locator('section[aria-labelledby="heading-buttons"]')).toHaveScreenshot('buttons.png');
  });

  test('Forms section matches baseline', async ({ page }) => {
    await expect(page.locator('section[aria-labelledby="heading-inputs"]')).toHaveScreenshot('forms.png');
  });

  test('Select section matches baseline', async ({ page }) => {
    await expect(page.locator('section[aria-labelledby="heading-select"]')).toHaveScreenshot('select.png');
  });

  test('Cards section matches baseline', async ({ page }) => {
    await expect(page.locator('section[aria-labelledby="heading-cards"]')).toHaveScreenshot('cards.png');
  });

  test('Alerts section matches baseline', async ({ page }) => {
    await expect(page.locator('section[aria-labelledby="heading-alerts"]')).toHaveScreenshot('alerts.png');
  });

  test('Badges section matches baseline', async ({ page }) => {
    await expect(page.locator('section[aria-labelledby="heading-badges"]')).toHaveScreenshot('badges.png');
  });

  test('Tabs section matches baseline (default state)', async ({ page }) => {
    await expect(page.locator('section[aria-labelledby="heading-tabs"]')).toHaveScreenshot('tabs-default.png');
  });

  test('Modal open state matches baseline', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    await expect(page).toHaveScreenshot('modal-open.png');
  });

  test('Table section matches baseline', async ({ page }) => {
    await expect(page.locator('section[aria-labelledby="heading-table"]')).toHaveScreenshot('table.png');
  });

  test('Avatar section matches baseline', async ({ page }) => {
    await expect(page.locator('section[aria-labelledby="heading-avatar"]')).toHaveScreenshot('avatar.png');
  });
});
