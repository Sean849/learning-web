import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

const INDEX_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('Interaction States', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(INDEX_URL);
  });

  // --- Buttons ---

  test('Primary button: hover changes backgroundColor', async ({ page }) => {
    const btn = page.locator('section[aria-labelledby="heading-buttons"] button:has-text("Primary")');
    await page.mouse.move(0, 0);
    const before = await btn.evaluate(el => getComputedStyle(el).backgroundColor);
    await btn.hover();
    const after = await btn.evaluate(el => getComputedStyle(el).backgroundColor);
    expect(before).not.toEqual(after);
  });

  test('Primary button: focus changes outline or box-shadow', async ({ page }) => {
    const btn = page.locator('section[aria-labelledby="heading-buttons"] button:has-text("Primary")');
    const outlineBefore = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowBefore = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    await btn.focus();
    const outlineAfter = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowAfter = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    expect(
      outlineAfter !== outlineBefore || shadowAfter !== shadowBefore,
      `No focus ring change: outline ${outlineBefore} → ${outlineAfter}; boxShadow ${shadowBefore} → ${shadowAfter}`
    ).toBe(true);
  });

  test('Secondary button: hover and focus state existence', async ({ page }) => {
    const btn = page.locator('section[aria-labelledby="heading-buttons"] button:has-text("Secondary")');
    await page.mouse.move(0, 0);
    const bgBefore = await btn.evaluate(el => getComputedStyle(el).backgroundColor);
    await btn.hover();
    const bgAfter = await btn.evaluate(el => getComputedStyle(el).backgroundColor);
    expect(bgBefore).not.toEqual(bgAfter);

    await page.mouse.move(0, 0);
    const outlineBefore = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowBefore = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    await btn.focus();
    const outlineAfter = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowAfter = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    expect(
      outlineAfter !== outlineBefore || shadowAfter !== shadowBefore,
      `No focus ring change: outline ${outlineBefore} → ${outlineAfter}; boxShadow ${shadowBefore} → ${shadowAfter}`
    ).toBe(true);
  });

  test('Ghost button: hover and focus state existence', async ({ page }) => {
    const btn = page.locator('section[aria-labelledby="heading-buttons"] button:has-text("Ghost")');
    await page.mouse.move(0, 0);
    const bgBefore = await btn.evaluate(el => getComputedStyle(el).backgroundColor);
    await btn.hover();
    const bgAfter = await btn.evaluate(el => getComputedStyle(el).backgroundColor);
    expect(bgBefore).not.toEqual(bgAfter);

    await page.mouse.move(0, 0);
    const outlineBefore = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowBefore = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    await btn.focus();
    const outlineAfter = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowAfter = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    expect(
      outlineAfter !== outlineBefore || shadowAfter !== shadowBefore,
      `No focus ring change: outline ${outlineBefore} → ${outlineAfter}; boxShadow ${shadowBefore} → ${shadowAfter}`
    ).toBe(true);
  });

  test('Destructive button: hover and focus state existence', async ({ page }) => {
    const btn = page.locator('section[aria-labelledby="heading-buttons"] button:has-text("Destructive")');
    await page.mouse.move(0, 0);
    const bgBefore = await btn.evaluate(el => getComputedStyle(el).backgroundColor);
    await btn.hover();
    const bgAfter = await btn.evaluate(el => getComputedStyle(el).backgroundColor);
    expect(bgBefore).not.toEqual(bgAfter);

    await page.mouse.move(0, 0);
    const outlineBefore = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowBefore = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    await btn.focus();
    const outlineAfter = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowAfter = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    expect(
      outlineAfter !== outlineBefore || shadowAfter !== shadowBefore,
      `No focus ring change: outline ${outlineBefore} → ${outlineAfter}; boxShadow ${shadowBefore} → ${shadowAfter}`
    ).toBe(true);
  });

  // --- Inputs ---

  test('Full name input: focus changes border-color or outline', async ({ page }) => {
    const input = page.locator('#input-text');
    const borderBefore = await input.evaluate(el => getComputedStyle(el).borderColor);
    const outlineBefore = await input.evaluate(el => getComputedStyle(el).outline);
    await input.focus();
    const borderAfter = await input.evaluate(el => getComputedStyle(el).borderColor);
    const outlineAfter = await input.evaluate(el => getComputedStyle(el).outline);
    expect(
      borderAfter !== borderBefore || outlineAfter !== outlineBefore,
      `No focus ring change: borderColor ${borderBefore} → ${borderAfter}; outline ${outlineBefore} → ${outlineAfter}`
    ).toBe(true);
  });

  test('Email input: focus state existence', async ({ page }) => {
    const input = page.locator('#input-email');
    const borderBefore = await input.evaluate(el => getComputedStyle(el).borderColor);
    const outlineBefore = await input.evaluate(el => getComputedStyle(el).outline);
    await input.focus();
    const borderAfter = await input.evaluate(el => getComputedStyle(el).borderColor);
    const outlineAfter = await input.evaluate(el => getComputedStyle(el).outline);
    expect(
      borderAfter !== borderBefore || outlineAfter !== outlineBefore,
      `No focus ring change: borderColor ${borderBefore} → ${borderAfter}; outline ${outlineBefore} → ${outlineAfter}`
    ).toBe(true);
  });

  test('Password input: focus state existence', async ({ page }) => {
    const input = page.locator('#input-password');
    const borderBefore = await input.evaluate(el => getComputedStyle(el).borderColor);
    const outlineBefore = await input.evaluate(el => getComputedStyle(el).outline);
    await input.focus();
    const borderAfter = await input.evaluate(el => getComputedStyle(el).borderColor);
    const outlineAfter = await input.evaluate(el => getComputedStyle(el).outline);
    expect(
      borderAfter !== borderBefore || outlineAfter !== outlineBefore,
      `No focus ring change: borderColor ${borderBefore} → ${borderAfter}; outline ${outlineBefore} → ${outlineAfter}`
    ).toBe(true);
  });

  test('Textarea: focus state existence', async ({ page }) => {
    const input = page.locator('#input-textarea');
    const borderBefore = await input.evaluate(el => getComputedStyle(el).borderColor);
    const outlineBefore = await input.evaluate(el => getComputedStyle(el).outline);
    await input.focus();
    const borderAfter = await input.evaluate(el => getComputedStyle(el).borderColor);
    const outlineAfter = await input.evaluate(el => getComputedStyle(el).outline);
    expect(
      borderAfter !== borderBefore || outlineAfter !== outlineBefore,
      `No focus ring change: borderColor ${borderBefore} → ${borderAfter}; outline ${outlineBefore} → ${outlineAfter}`
    ).toBe(true);
  });

  test('Country select: focus state existence', async ({ page }) => {
    const select = page.locator('#select-country');
    const borderBefore = await select.evaluate(el => getComputedStyle(el).borderColor);
    const outlineBefore = await select.evaluate(el => getComputedStyle(el).outline);
    await select.focus();
    const borderAfter = await select.evaluate(el => getComputedStyle(el).borderColor);
    const outlineAfter = await select.evaluate(el => getComputedStyle(el).outline);
    expect(
      borderAfter !== borderBefore || outlineAfter !== outlineBefore,
      `No focus ring change: borderColor ${borderBefore} → ${borderAfter}; outline ${outlineBefore} → ${outlineAfter}`
    ).toBe(true);
  });

  // --- Card buttons ---

  test('Card Confirm button: hover and focus state existence', async ({ page }) => {
    const btn = page.locator('section[aria-labelledby="heading-cards"] article').nth(2).locator('button:has-text("Confirm")');
    await page.mouse.move(0, 0);
    const bgBefore = await btn.evaluate(el => getComputedStyle(el).backgroundColor);
    await btn.hover();
    const bgAfter = await btn.evaluate(el => getComputedStyle(el).backgroundColor);
    expect(bgBefore).not.toEqual(bgAfter);

    await page.mouse.move(0, 0);
    const outlineBefore = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowBefore = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    await btn.focus();
    const outlineAfter = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowAfter = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    expect(
      outlineAfter !== outlineBefore || shadowAfter !== shadowBefore,
      `No focus ring change: outline ${outlineBefore} → ${outlineAfter}; boxShadow ${shadowBefore} → ${shadowAfter}`
    ).toBe(true);
  });

  test('Card Cancel button: hover and focus state existence', async ({ page }) => {
    const btn = page.locator('section[aria-labelledby="heading-cards"] article').nth(2).locator('button:has-text("Cancel")');
    await page.mouse.move(0, 0);
    const bgBefore = await btn.evaluate(el => getComputedStyle(el).backgroundColor);
    await btn.hover();
    const bgAfter = await btn.evaluate(el => getComputedStyle(el).backgroundColor);
    expect(bgBefore).not.toEqual(bgAfter);

    await page.mouse.move(0, 0);
    const outlineBefore = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowBefore = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    await btn.focus();
    const outlineAfter = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowAfter = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    expect(
      outlineAfter !== outlineBefore || shadowAfter !== shadowBefore,
      `No focus ring change: outline ${outlineBefore} → ${outlineAfter}; boxShadow ${shadowBefore} → ${shadowAfter}`
    ).toBe(true);
  });

  // --- Modal buttons (modal must be open) ---

  test('Modal Close button: focus state existence', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    const btn = page.locator('#modal-close');
    const outlineBefore = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowBefore = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Tab');
    await expect(btn).toBeFocused();
    const outlineAfter = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowAfter = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    expect(
      outlineAfter !== outlineBefore || shadowAfter !== shadowBefore,
      `No focus ring change: outline ${outlineBefore} → ${outlineAfter}; boxShadow ${shadowBefore} → ${shadowAfter}`
    ).toBe(true);
  });

  test('Modal Cancel button: focus state existence', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    const btn = page.locator('#modal-cancel');
    const outlineBefore = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowBefore = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    await page.keyboard.press('Tab');
    await expect(btn).toBeFocused();
    const outlineAfter = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowAfter = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    expect(
      outlineAfter !== outlineBefore || shadowAfter !== shadowBefore,
      `No focus ring change: outline ${outlineBefore} → ${outlineAfter}; boxShadow ${shadowBefore} → ${shadowAfter}`
    ).toBe(true);
  });

  test('Modal Confirm button: focus state existence', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    const btn = page.locator('#modal-confirm');
    const outlineBefore = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowBefore = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(btn).toBeFocused();
    const outlineAfter = await btn.evaluate(el => getComputedStyle(el).outline);
    const shadowAfter = await btn.evaluate(el => getComputedStyle(el).boxShadow);
    expect(
      outlineAfter !== outlineBefore || shadowAfter !== shadowBefore,
      `No focus ring change: outline ${outlineBefore} → ${outlineAfter}; boxShadow ${shadowBefore} → ${shadowAfter}`
    ).toBe(true);
  });

  // --- Tab buttons ---

  test('Tab buttons (Features, Specifications): hover changes color or border-color', async ({ page }) => {
    for (const tabId of ['#tab-features', '#tab-specs']) {
      const tab = page.locator(tabId);
      await page.mouse.move(0, 0);
      const colorBefore = await tab.evaluate(el => getComputedStyle(el).color);
      const borderBefore = await tab.evaluate(el => getComputedStyle(el).borderColor);
      await tab.hover();
      const colorAfter = await tab.evaluate(el => getComputedStyle(el).color);
      const borderAfter = await tab.evaluate(el => getComputedStyle(el).borderColor);
      expect(
        colorAfter !== colorBefore || borderAfter !== borderBefore,
        `No hover state change on ${tabId}: color ${colorBefore} → ${colorAfter}; borderColor ${borderBefore} → ${borderAfter}`
      ).toBe(true);
    }
  });

  test('Tab buttons (Features, Specifications): focus-visible ring state existence', async ({ page }) => {
    for (const tabId of ['#tab-features', '#tab-specs']) {
      const tab = page.locator(tabId);
      const outlineBefore = await tab.evaluate(el => getComputedStyle(el).outline);
      const shadowBefore = await tab.evaluate(el => getComputedStyle(el).boxShadow);
      await tab.focus();
      const outlineAfter = await tab.evaluate(el => getComputedStyle(el).outline);
      const shadowAfter = await tab.evaluate(el => getComputedStyle(el).boxShadow);
      expect(
        outlineAfter !== outlineBefore || shadowAfter !== shadowBefore,
        `No focus ring change on ${tabId}: outline ${outlineBefore} → ${outlineAfter}; boxShadow ${shadowBefore} → ${shadowAfter}`
      ).toBe(true);
    }
  });
});
