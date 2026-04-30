import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

const INDEX_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('Buttons', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(INDEX_URL);
  });

  test('all five button variants are present in the DOM', async ({ page }) => {
    await expect(
      page.locator('section[aria-labelledby="heading-buttons"] button')
    ).toHaveCount(5);
  });

  test('each enabled button displays its visible label text', async ({ page }) => {
    for (const label of ['Primary', 'Secondary', 'Ghost', 'Destructive']) {
      await expect(page.locator(`button:has-text("${label}")`)).toBeVisible();
    }
  });

  test('disabled button has the native disabled attribute', async ({ page }) => {
    await expect(page.locator('button:has-text("Disabled")')).toBeDisabled();
  });

  test('disabled button is not in the Tab order', async ({ page }) => {
    const section = page.locator('section[aria-labelledby="heading-buttons"]');
    await section.locator('button:has-text("Primary")').focus();

    const sequence: string[] = [
      await page.evaluate(() => document.activeElement?.textContent?.trim() ?? ''),
    ];

    for (let i = 0; i < 3; i++) {
      await page.keyboard.press('Tab');
      sequence.push(
        await page.evaluate(() => document.activeElement?.textContent?.trim() ?? '')
      );
    }

    expect(sequence).toEqual(['Primary', 'Secondary', 'Ghost', 'Destructive']);
    expect(sequence).not.toContain('Disabled');
  });

  test('enabled buttons receive keyboard focus', async ({ page }) => {
    const section = page.locator('section[aria-labelledby="heading-buttons"]');
    for (const label of ['Primary', 'Secondary', 'Ghost', 'Destructive']) {
      const button = section.locator(`button:has-text("${label}")`);
      await button.focus();
      await expect(button).toBeFocused();
    }
  });

  test('focus-visible ring appears on keyboard focus', async ({ page }) => {
    const primary = page
      .locator('section[aria-labelledby="heading-buttons"]')
      .locator('button:has-text("Primary")');

    const before = await primary.evaluate((el) => {
      const style = getComputedStyle(el);
      return { outline: style.outline, boxShadow: style.boxShadow };
    });

    await primary.focus();

    const after = await primary.evaluate((el) => {
      const style = getComputedStyle(el);
      return { outline: style.outline, boxShadow: style.boxShadow };
    });

    expect(
      before.outline !== after.outline || before.boxShadow !== after.boxShadow
    ).toBe(true);
  });

  test('hover changes the button background color', async ({ page }) => {
    const primary = page
      .locator('section[aria-labelledby="heading-buttons"]')
      .locator('button:has-text("Primary")');

    await page.mouse.move(0, 0);
    const before = await primary.evaluate((el) => getComputedStyle(el).backgroundColor);

    await primary.hover();

    const after = await primary.evaluate((el) => getComputedStyle(el).backgroundColor);

    expect(before).not.toEqual(after);
  });

  test('Space and Enter do not throw errors when a button is focused', async ({ page }) => {
    const errors: Error[] = [];
    page.on('pageerror', (err) => errors.push(err));

    const primary = page
      .locator('section[aria-labelledby="heading-buttons"]')
      .locator('button:has-text("Primary")');

    await primary.focus();
    await page.keyboard.press('Space');
    await page.keyboard.press('Enter');

    expect(errors).toHaveLength(0);
  });
});
