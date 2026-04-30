import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

const INDEX_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('Alerts', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(INDEX_URL);
  });

  test('Info alert has role="status"', async ({ page }) => {
    const alert = page.locator('[role="status"]:has-text("Info")');
    await expect(alert).toHaveAttribute('role', 'status');
  });

  test('Success alert has role="status"', async ({ page }) => {
    const alert = page.locator('[role="status"]:has-text("Success")');
    await expect(alert).toHaveAttribute('role', 'status');
  });

  test('Warning alert has role="alert"', async ({ page }) => {
    const alert = page.locator('[role="alert"]:has-text("Warning")');
    await expect(alert).toHaveAttribute('role', 'alert');
  });

  test('Error alert has role="alert"', async ({ page }) => {
    const alert = page.locator('[role="alert"]:has-text("Error")');
    await expect(alert).toHaveAttribute('role', 'alert');
  });

  test('each alert displays both a title and body text', async ({ page }) => {
    const cases = [
      { selector: '[role="status"]:has-text("Info")',    title: 'Info' },
      { selector: '[role="status"]:has-text("Success")', title: 'Success' },
      { selector: '[role="alert"]:has-text("Warning")',  title: 'Warning' },
      { selector: '[role="alert"]:has-text("Error")',    title: 'Error' },
    ];

    for (const { selector, title } of cases) {
      const paragraphs = page.locator(selector).locator('p');
      await expect(paragraphs).toHaveCount(2);
      await expect(paragraphs.first()).toHaveText(title);
    }
  });

  test('alert icons have aria-hidden="true"', async ({ page }) => {
    const alertSelectors = [
      '[role="status"]:has-text("Info")',
      '[role="status"]:has-text("Success")',
      '[role="alert"]:has-text("Warning")',
      '[role="alert"]:has-text("Error")',
    ];

    for (const selector of alertSelectors) {
      const icon = page.locator(selector).locator('span[aria-hidden="true"]');
      await expect(icon).toHaveAttribute('aria-hidden', 'true');
    }
  });

  test('all four alerts are visible on page load', async ({ page }) => {
    const alerts = page.locator('[role="status"], [role="alert"]');
    await expect(alerts).toHaveCount(4);
    for (let i = 0; i < 4; i++) {
      await expect(alerts.nth(i)).toBeVisible();
    }
  });
});
