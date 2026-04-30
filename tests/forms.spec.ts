import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

const INDEX_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('Forms', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(INDEX_URL);
  });

  test('every input has a programmatically associated label', async ({ page }) => {
    await expect(page.locator('label[for="input-text"]')).toBeVisible();
    await expect(page.locator('label[for="input-email"]')).toBeVisible();
    await expect(page.locator('label[for="input-password"]')).toBeVisible();
    await expect(page.locator('label[for="input-textarea"]')).toBeVisible();
  });

  test('each input has an aria-describedby that resolves to a visible hint element', async ({ page }) => {
    const inputIds = ['input-text', 'input-email', 'input-password', 'input-textarea'];
    for (const id of inputIds) {
      const hintId = await page.locator(`#${id}`).getAttribute('aria-describedby');
      await expect(page.locator(`#${hintId}`)).toBeVisible();
    }
  });

  test('text input accepts and retains typed input', async ({ page }) => {
    const input = page.locator('#input-text');
    await input.fill('Jane Doe');
    await expect(input).toHaveValue('Jane Doe');
  });

  test("email input's native validity rejects a non-email value", async ({ page }) => {
    const input = page.locator('#input-email');
    await input.fill('notanemail');
    const typeMismatch = await input.evaluate((el: HTMLInputElement) => el.validity.typeMismatch);
    expect(typeMismatch).toBe(true);
  });

  test('password input masks its value via type="password"', async ({ page }) => {
    await expect(page.locator('#input-password')).toHaveAttribute('type', 'password');
  });

  test('textarea accepts multi-line input and retains newlines', async ({ page }) => {
    const textarea = page.locator('#input-textarea');
    await textarea.fill('Line 1\nLine 2');
    await expect(textarea).toHaveValue(/Line 1\nLine 2/);
  });

  test('labels are persistent elements, not placeholder-only labels', async ({ page }) => {
    const inputIds = ['input-text', 'input-email', 'input-password', 'input-textarea'];
    for (const id of inputIds) {
      const label = page.locator(`label[for="${id}"]`);
      await expect(label).toBeVisible();
      await expect(label).not.toHaveText('');
    }
  });

  test('each input has a correct autocomplete attribute', async ({ page }) => {
    await expect(page.locator('#input-text')).toHaveAttribute('autocomplete', 'name');
    await expect(page.locator('#input-email')).toHaveAttribute('autocomplete', 'email');
    await expect(page.locator('#input-password')).toHaveAttribute('autocomplete', 'current-password');
  });

  test('inputs show a visible focus ring on keyboard focus', async ({ page }) => {
    const input = page.locator('#input-text');
    const borderBefore = await input.evaluate(el => getComputedStyle(el).borderColor);
    const outlineBefore = await input.evaluate(el => getComputedStyle(el).outline);
    await input.focus();
    const borderAfter = await input.evaluate(el => getComputedStyle(el).borderColor);
    const outlineAfter = await input.evaluate(el => getComputedStyle(el).outline);
    expect(borderAfter !== borderBefore || outlineAfter !== outlineBefore).toBe(true);
  });
});
