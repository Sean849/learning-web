import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

const INDEX_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('Table', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(INDEX_URL);
  });

  test('table has aria-label="Sample user data"', async ({ page }) => {
    await expect(page.locator('table')).toHaveAttribute('aria-label', 'Sample user data');
  });

  test('table has a <caption> element', async ({ page }) => {
    await expect(page.locator('table caption')).toBeAttached();
  });

  test('all four column headers have scope="col"', async ({ page }) => {
    await expect(page.locator('th[scope="col"]')).toHaveCount(4);
  });

  test('four data rows are rendered in <tbody>', async ({ page }) => {
    await expect(page.locator('tbody tr')).toHaveCount(4);
  });

  test('status column displays correctly labeled badge text for each row', async ({ page }) => {
    const rows = [
      { index: 0, text: 'Active',  colorPattern: /220,\s*252/ },
      { index: 1, text: 'Active',  colorPattern: /220,\s*252/ },
      { index: 2, text: 'Offline', colorPattern: /241,\s*245/ },
      { index: 3, text: 'Pending', colorPattern: /254,\s*249/ },
    ];

    for (const { index, text, colorPattern } of rows) {
      const badge = page.locator('tbody tr').nth(index).locator('span.rounded-full');
      await expect(badge).toHaveText(text);
      await expect(badge).toHaveCSS('background-color', colorPattern);
    }
  });

  test('table container has overflow-x-auto for responsive horizontal scrolling', async ({ page }) => {
    await expect(page.locator('div.overflow-x-auto:has(table)')).toBeAttached();
  });

  test('all four row names are present and visible', async ({ page }) => {
    const names = ['Sean Silverio', 'Jane Doe', 'Carlos Reyes', 'Priya Nair'];
    for (const name of names) {
      await expect(page.locator(`td:has-text("${name}")`)).toBeVisible();
    }
  });
});
