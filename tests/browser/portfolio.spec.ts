import { expect, test } from '@playwright/test';

test('portfolio survives direct load, refresh, responsive sliders and media', async ({ page, isMobile }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.getByText('Not Your Average Software Developer')).toBeVisible();
  for (const section of ['work', 'projects', 'expertise', 'benefits']) {
    await expect(page.locator(`#${section}`)).toHaveCount(1);
  }
  const slider = page.locator(isMobile ? '.cards-container .swiper' : '.coverflow-slides-container .swiper');
  await slider.scrollIntoViewIfNeeded();
  await expect(slider).toBeVisible();
  await expect(slider).toHaveClass(/swiper-initialized/);
  if (!isMobile) {
    await slider.locator('.swiper-pagination-bullet').nth(1).click();
    await expect(slider.locator('.swiper-pagination-bullet').nth(1)).toHaveClass(/swiper-pagination-bullet-active/);
    const active = slider.locator('.swiper-slide-active');
    await active.hover();
    await active.getByRole('button', { name: /^Open details/ }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByRole('dialog').getByText('Tech Stack', { exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
  } else {
    const bounds = await slider.boundingBox();
    if (!bounds) throw new Error('Missing mobile slider');
    await page.mouse.move(bounds.x + bounds.width * 0.8, bounds.y + bounds.height / 2);
    await page.mouse.down();
    await page.mouse.move(bounds.x + bounds.width * 0.1, bounds.y + bounds.height / 2, { steps: 12 });
    await page.mouse.up();
    await expect.poll(() => slider.locator('.swiper-slide-active').evaluate((slide) => Array.from(slide.parentElement!.children).indexOf(slide))).toBeGreaterThan(0);
  }
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.getByText('Not Your Average Software Developer')).toBeVisible();
  const portrait = page.getByAltText('Picture of the author').first();
  await expect(portrait).toBeVisible();
  await expect.poll(() => portrait.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

test('desktop dialogs support keyboard close and preserve outgoing links', async ({ page, isMobile }) => {
  test.skip(isMobile, 'The existing mobile header intentionally omits these dialogs.');
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  // Wait for a real client effect before sending keyboard events to server-rendered controls.
  await expect(page.locator('.coverflow-slides-container .swiper')).toHaveClass(/swiper-initialized/);
  for (const label of ['About', 'Contact']) {
    const trigger = page.getByRole('button', { name: label, exact: true });
    await trigger.focus();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog', { name: label });
    await expect(dialog).toBeVisible();
    await expect(page.locator('#portfolio-content')).toHaveAttribute('aria-hidden', 'true');
    if (label === 'Contact') {
      await expect(dialog.getByRole('link', { name: 'Hire me' })).toHaveAttribute('href', /^https:\/\/mail\.google\.com\//);
    }
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await trigger.click();
    await page.getByRole('button', { name: 'Close dialog' }).click();
    await expect(dialog).toHaveCount(0);
  }
});
