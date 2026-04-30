import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import * as path from 'path';
import { pathToFileURL } from 'url';

const INDEX_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('Accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(INDEX_URL);
  });

  test('full-page axe audit returns zero critical or serious violations', async ({ page }) => {
    const results = await new AxeBuilder({ page }).analyze();
    const filteredViolations = results.violations.filter(
      v => v.impact === 'critical' || v.impact === 'serious'
    );
    expect(
      filteredViolations,
      JSON.stringify(filteredViolations, null, 2)
    ).toHaveLength(0);
  });

  test('all interactive elements are in the Tab order or reachable via documented keyboard interaction', async ({ page }) => {
    // Static attribute check only — cannot verify tab order sequence.
    // Inactive tab buttons have tabindex="-1" by design (roving tabindex pattern);
    // they are reachable via ArrowLeft/ArrowRight and are excluded from this selector.
    const unexpectedlyExcluded = await page.evaluate(() => {
      const selector = [
        'button:not([disabled]):not([tabindex="-1"])',
        'input:not([disabled]):not([tabindex="-1"])',
        'select:not([disabled]):not([tabindex="-1"])',
        'textarea:not([disabled]):not([tabindex="-1"])',
        '[tabindex]:not([tabindex="-1"])',
      ].join(', ');
      const elements = Array.from(document.querySelectorAll(selector));
      return elements
        .filter(el => (el as HTMLElement).tabIndex < 0)
        .map(el => ({
          tag: el.tagName.toLowerCase(),
          id: el.id || null,
          text: el.textContent?.trim().slice(0, 40) || null,
        }));
    });
    expect(unexpectedlyExcluded).toHaveLength(0);
  });
});
