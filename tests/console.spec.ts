import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

const INDEX_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('Console', () => {
  test('page loads with zero console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    await page.goto(INDEX_URL);
    expect(errors, errors.join('\n')).toHaveLength(0);
  });

  test('page loads with zero unhandled promise rejections', async ({ page }) => {
    const rejections: string[] = [];
    page.on('pageerror', err => rejections.push(err.message));
    await page.goto(INDEX_URL);
    expect(rejections, rejections.join('\n')).toHaveLength(0);
  });

  test('no console errors fire after a full modal open/close cycle', async ({ page }) => {
    await page.goto(INDEX_URL);
    const errors: string[] = [];
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    await page.locator('#modal-trigger').click();
    await expect(page.locator('#modal-overlay')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#modal-overlay')).toBeHidden();
    expect(errors, errors.join('\n')).toHaveLength(0);
  });

  test('no console errors fire after a full tab navigation cycle', async ({ page }) => {
    await page.goto(INDEX_URL);
    const errors: string[] = [];
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    await page.locator('#tab-features').click();
    await page.locator('#tab-specs').click();
    await page.locator('#tab-overview').click();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowLeft');
    expect(errors, errors.join('\n')).toHaveLength(0);
  });
});
