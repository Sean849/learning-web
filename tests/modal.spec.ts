import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

const INDEX_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('Modal', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(INDEX_URL);
  });

  test('modal overlay is hidden on page load', async ({ page }) => {
    await expect(page.locator('#modal-overlay')).toBeHidden();
  });

  test('clicking "Open Modal" makes the overlay visible', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
  });

  test('modal dialog has role="dialog" and aria-modal="true"', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    await expect(page.locator('#modal-dialog')).toHaveAttribute('role', 'dialog');
    await expect(page.locator('#modal-dialog')).toHaveAttribute('aria-modal', 'true');
  });

  test('modal has an accessible title via aria-labelledby', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    const titleId = await page.locator('#modal-dialog').getAttribute('aria-labelledby');
    await expect(page.locator(`#${titleId}`)).toHaveText('Confirm action');
  });

  test('focus moves to the first focusable element inside the modal on open', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    await expect(page.locator('#modal-close')).toBeFocused();
  });

  test('Escape key closes the modal and returns focus to the trigger', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#modal-overlay')).toBeHidden();
    await expect(page.locator('#modal-trigger')).toBeFocused();
  });

  test('clicking the backdrop closes the modal', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    await page.locator('#modal-overlay').click({ position: { x: 10, y: 10 } });
    await expect(page.locator('#modal-overlay')).toBeHidden();
  });

  test('clicking Cancel closes the modal', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    await page.locator('#modal-cancel').click();
    await expect(page.locator('#modal-overlay')).toBeHidden();
  });

  test('clicking Confirm closes the modal', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    await page.locator('#modal-confirm').click();
    await expect(page.locator('#modal-overlay')).toBeHidden();
  });

  test('focus returns to the trigger button after close, regardless of how the modal is dismissed', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#modal-trigger')).toBeFocused();

    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    await page.locator('#modal-overlay').click({ position: { x: 10, y: 10 } });
    await expect(page.locator('#modal-trigger')).toBeFocused();

    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    await page.locator('#modal-cancel').click();
    await expect(page.locator('#modal-trigger')).toBeFocused();

    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    await page.locator('#modal-confirm').click();
    await expect(page.locator('#modal-trigger')).toBeFocused();
  });

  test('Tab wraps from the last focusable element back to the first inside the modal', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    await page.locator('#modal-confirm').focus();
    await page.keyboard.press('Tab');
    await expect(page.locator('#modal-close')).toBeFocused();
  });

  test('Shift+Tab wraps from the first focusable element to the last inside the modal', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    await page.locator('#modal-close').focus();
    await page.keyboard.press('Shift+Tab');
    await expect(page.locator('#modal-confirm')).toBeFocused();
  });

  test('no focusable element outside the modal is reachable via Tab while it is open', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    await page.locator('#modal-close').focus();
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Tab');
      const isInsideDialog = await page.evaluate(
        () => document.querySelector('#modal-dialog')!.contains(document.activeElement)
      );
      expect(isInsideDialog).toBe(true);
    }
  });

  test('body scroll is locked while the modal is open', async ({ page }) => {
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    const overflow = await page.evaluate(() => getComputedStyle(document.body).overflow);
    expect(overflow).toBe('hidden');
  });
});
