import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

const INDEX_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('Tabs', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(INDEX_URL);
  });

  test('Overview tab is active on page load', async ({ page }) => {
    await expect(page.locator('#tab-overview')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#tab-overview')).toHaveAttribute('tabindex', '0');
  });

  test('inactive tabs have aria-selected="false" and tabindex="-1" on page load', async ({ page }) => {
    await expect(page.locator('#tab-features')).toHaveAttribute('aria-selected', 'false');
    await expect(page.locator('#tab-features')).toHaveAttribute('tabindex', '-1');
    await expect(page.locator('#tab-specs')).toHaveAttribute('aria-selected', 'false');
    await expect(page.locator('#tab-specs')).toHaveAttribute('tabindex', '-1');
  });

  test('Overview panel is visible; Features and Specifications panels are hidden on load', async ({ page }) => {
    await expect(page.locator('#panel-overview')).toBeVisible();
    await expect(page.locator('#panel-features')).toBeHidden();
    await expect(page.locator('#panel-specs')).toBeHidden();
  });

  test('clicking the Features tab activates it and reveals its panel', async ({ page }) => {
    await page.locator('#tab-features').click();
    await expect(page.locator('#tab-features')).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('#panel-overview')).toBeHidden();
    await expect(page.locator('#panel-features')).toBeVisible();
  });

  test('ArrowRight moves focus from Overview to Features and activates it', async ({ page }) => {
    await page.locator('#tab-overview').click();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#tab-features')).toBeFocused();
    await expect(page.locator('#tab-features')).toHaveAttribute('aria-selected', 'true');
  });

  test('ArrowLeft moves focus from Features back to Overview', async ({ page }) => {
    await page.locator('#tab-features').click();
    await page.keyboard.press('ArrowLeft');
    await expect(page.locator('#tab-overview')).toBeFocused();
    await expect(page.locator('#tab-overview')).toHaveAttribute('aria-selected', 'true');
  });

  test('Home key jumps to the first tab (Overview) from any position', async ({ page }) => {
    await page.locator('#tab-specs').click();
    await page.keyboard.press('Home');
    await expect(page.locator('#tab-overview')).toBeFocused();
    await expect(page.locator('#tab-overview')).toHaveAttribute('aria-selected', 'true');
  });

  test('End key jumps to the last tab (Specifications) from any position', async ({ page }) => {
    await page.locator('#tab-overview').click();
    await page.keyboard.press('End');
    await expect(page.locator('#tab-specs')).toBeFocused();
    await expect(page.locator('#tab-specs')).toHaveAttribute('aria-selected', 'true');
  });

  test('ArrowRight wraps from Specifications back to Overview', async ({ page }) => {
    await page.locator('#tab-specs').click();
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#tab-overview')).toBeFocused();
  });

  test('Tab key moves focus out of the tablist, not to the next tab', async ({ page }) => {
    await page.locator('#tab-features').click();
    await page.keyboard.press('Tab');
    const role = await page.evaluate(() => document.activeElement?.getAttribute('role'));
    expect(role).not.toBe('tab');
  });

  test('aria-controls on each tab resolves to its panel id', async ({ page }) => {
    const tabIds = ['#tab-overview', '#tab-features', '#tab-specs'];
    for (const tabId of tabIds) {
      const panelId = await page.locator(tabId).getAttribute('aria-controls');
      await expect(page.locator(`#${panelId}`)).toBeAttached();
    }
  });
});
