import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

const INDEX_URL = pathToFileURL(path.resolve(__dirname, '..', 'index.html')).href;

test.describe('Responsive', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(INDEX_URL);
  });

  test('no horizontal scroll at 375px (mobile)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.body.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth, `body.scrollWidth (${scrollWidth}) exceeds window.innerWidth (${innerWidth})`).toBeLessThanOrEqual(innerWidth);
  });

  test('no horizontal scroll at 768px (tablet)', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.body.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth, `body.scrollWidth (${scrollWidth}) exceeds window.innerWidth (${innerWidth})`).toBeLessThanOrEqual(innerWidth);
  });

  test('no horizontal scroll at 1280px (desktop)', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.body.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth, `body.scrollWidth (${scrollWidth}) exceeds window.innerWidth (${innerWidth})`).toBeLessThanOrEqual(innerWidth);
  });

  test('no child element overflows the viewport width at 375px', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    const overflowing = await page.evaluate(() =>
      Array.from(document.querySelectorAll('*'))
        .filter(el => el.getBoundingClientRect().right > window.innerWidth)
        .map(el => ({
          tag: el.tagName.toLowerCase(),
          classes: (el as HTMLElement).className || null,
          text: el.textContent?.trim().slice(0, 40) || null,
        }))
    );
    expect(overflowing, JSON.stringify(overflowing, null, 2)).toHaveLength(0);
  });
});
