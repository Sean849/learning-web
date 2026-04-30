import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

const INDEX_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('Cards', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(INDEX_URL);
  });

  test('three card articles are rendered', async ({ page }) => {
    const articles = page.locator('section[aria-labelledby="heading-cards"] article');
    await expect(articles).toHaveCount(3);
  });

  test('each card contains a visible h3 heading', async ({ page }) => {
    const articles = page.locator('section[aria-labelledby="heading-cards"] article');
    for (let i = 0; i < 3; i++) {
      await expect(articles.nth(i).locator('h3')).toBeVisible();
    }
  });

  test('Basic card and Card with Image contain visible body text', async ({ page }) => {
    const articles = page.locator('section[aria-labelledby="heading-cards"] article');
    await expect(articles.nth(0).locator('p').first()).toBeVisible();
    await expect(articles.nth(1).locator('p').first()).toBeVisible();
  });

  test('Card with Image renders the image placeholder region with non-zero height', async ({ page }) => {
    const cardWithImage = page.locator('section[aria-labelledby="heading-cards"] article').nth(1);
    await expect(cardWithImage.locator('.h-36')).toBeVisible();
  });

  test('image placeholder decorative element has aria-hidden="true"', async ({ page }) => {
    await expect(
      page.locator('[aria-hidden="true"]:has-text("▦")')
    ).toHaveAttribute('aria-hidden', 'true');
  });

  test('Card with Actions renders exactly two buttons — Confirm and Cancel', async ({ page }) => {
    const cardWithActions = page.locator('section[aria-labelledby="heading-cards"] article').nth(2);
    await expect(cardWithActions.locator('button')).toHaveCount(2);
    await expect(cardWithActions.locator('button:has-text("Confirm")')).toBeVisible();
    await expect(cardWithActions.locator('button:has-text("Cancel")')).toBeVisible();
  });

  test('card action buttons are keyboard-focusable and show a visible focus ring', async ({ page }) => {
    const cardWithActions = page.locator('section[aria-labelledby="heading-cards"] article').nth(2);
    const confirmBtn = cardWithActions.locator('button:has-text("Confirm")');
    const cancelBtn = cardWithActions.locator('button:has-text("Cancel")');

    const confirmOutlineBefore = await confirmBtn.evaluate(el => getComputedStyle(el).outline);
    const confirmShadowBefore = await confirmBtn.evaluate(el => getComputedStyle(el).boxShadow);
    await confirmBtn.focus();
    await expect(confirmBtn).toBeFocused();
    const confirmOutlineAfter = await confirmBtn.evaluate(el => getComputedStyle(el).outline);
    const confirmShadowAfter = await confirmBtn.evaluate(el => getComputedStyle(el).boxShadow);
    expect(
      confirmOutlineAfter !== confirmOutlineBefore || confirmShadowAfter !== confirmShadowBefore
    ).toBe(true);

    const cancelOutlineBefore = await cancelBtn.evaluate(el => getComputedStyle(el).outline);
    const cancelShadowBefore = await cancelBtn.evaluate(el => getComputedStyle(el).boxShadow);
    await cancelBtn.focus();
    await expect(cancelBtn).toBeFocused();
    const cancelOutlineAfter = await cancelBtn.evaluate(el => getComputedStyle(el).outline);
    const cancelShadowAfter = await cancelBtn.evaluate(el => getComputedStyle(el).boxShadow);
    expect(
      cancelOutlineAfter !== cancelOutlineBefore || cancelShadowAfter !== cancelShadowBefore
    ).toBe(true);
  });
});
