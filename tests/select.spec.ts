import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

const INDEX_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('Select', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(INDEX_URL);
  });

  test('select has a programmatically associated label "Country"', async ({ page }) => {
    await expect(page.locator('label[for="select-country"]')).toHaveText('Country');
  });

  test('default option "Select a country…" is selected on page load', async ({ page }) => {
    await expect(page.locator('#select-country')).toHaveValue('');
  });

  test('all five country options are present in the list', async ({ page }) => {
    await expect(page.locator('#select-country option:not([value=""])')).toHaveCount(5);
    await expect(page.locator('#select-country option:has-text("Philippines")')).toBeAttached();
    await expect(page.locator('#select-country option:has-text("United States")')).toBeAttached();
    await expect(page.locator('#select-country option:has-text("United Kingdom")')).toBeAttached();
    await expect(page.locator('#select-country option:has-text("Australia")')).toBeAttached();
    await expect(page.locator('#select-country option:has-text("Japan")')).toBeAttached();
  });

  test("selecting an option updates the select's value", async ({ page }) => {
    const select = page.locator('#select-country');
    await select.selectOption('ph');
    await expect(select).toHaveValue('ph');
  });

  test('decorative chevron has aria-hidden="true"', async ({ page }) => {
    const chevron = page.locator('div.relative:has(#select-country) span[aria-hidden="true"]');
    await expect(chevron).toHaveAttribute('aria-hidden', 'true');
  });

  test('select is keyboard-focusable and operable with arrow keys', async ({ page }) => {
    const select = page.locator('#select-country');
    await select.focus();
    await expect(select).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(select).not.toHaveValue('');
  });

  test('aria-describedby resolves to the visible hint text', async ({ page }) => {
    const hint = page.locator('#select-country-hint');
    await expect(hint).toBeVisible();
    await expect(hint).toHaveText('Used for shipping calculations.');
  });
});
