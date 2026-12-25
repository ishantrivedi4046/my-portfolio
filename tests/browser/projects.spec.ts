import { expect, test, type Locator, type Page } from '@playwright/test';

const PROJECT_TITLES = ['Portfolio Website', 'Rove Charging', 'Rume', 'Emotag Commits'];
const MAX_TAB_PRESSES = 10;

const tabTo = async (page: Page, target: Locator): Promise<void> => {
  for (let press = 0; press < MAX_TAB_PRESSES; press += 1) {
    await page.keyboard.press('Tab');
    if (await target.evaluateAll((elements) => elements.some((element) => element === document.activeElement))) return;
  }
  throw new Error(`Not reachable with ${MAX_TAB_PRESSES} presses of Tab: ${target}`);
};

// Focusing something off to the side can scroll its container and leave the slider crooked.
const sidewaysScroll = (slider: Locator): Promise<number> => slider.evaluate((element) => {
  let total = 0;
  for (let node: Element | null = element; node; node = node.parentElement) total += Math.abs(node.scrollLeft);
  return total;
});

test('every project opens and closes with only the keyboard', async ({ page, isMobile }) => {
  test.skip(isMobile, 'The mobile layout shows project cards without a details dialog.');
  await page.route('**/videos/**', (route) => route.abort());
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const slider = page.locator('.coverflow-slides-container .swiper');
  await expect(slider).toHaveClass(/swiper-initialized/);
  await page.getByRole('button', { name: 'Contact', exact: true }).focus();
  for (const [index, title] of PROJECT_TITLES.entries()) {
    const trigger = page.getByRole('button', { name: `Open details for ${title}` });
    await tabTo(page, trigger);
    await expect(slider.locator('.swiper-slide').nth(index)).toHaveClass(/swiper-slide-active/);
    await expect(trigger).toHaveCSS('opacity', '1');
    await expect(trigger).toBeInViewport();
    expect(await sidewaysScroll(slider)).toBe(0);
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByText(title, { exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
  }
});
