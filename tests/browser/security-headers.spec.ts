import { expect, test, type Page } from '@playwright/test';

declare global {
  interface Window {
    reportBlocked: (entry: string) => void;
  }
}

const EXPECTED_HEADERS = {
  'x-frame-options': 'DENY',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': 'camera=(), microphone=(), geolocation=()',
};
const EXPECTED_RULES = ["default-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'"];
const PROJECT_COUNT = 4;

// The browser reports everything the policy blocks, even requests that never leave the page.
const collectBlocked = async (page: Page): Promise<string[]> => {
  const blocked: string[] = [];
  // The policy is applied before this stub, so a blocked video still counts without downloading any.
  await page.route('**/videos/**', (route) => route.fulfill({ contentType: 'video/mp4', body: '' }));
  await page.exposeFunction('reportBlocked', (entry: string) => blocked.push(entry));
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (event) => {
      window.reportBlocked(`${event.effectiveDirective} ${event.blockedURI}`);
    });
  });
  return blocked;
};

test('pages, missing pages and files all carry the security headers', async ({ request }) => {
  for (const path of ['/', '/missing-page', '/logo.svg']) {
    const headers = (await request.get(path)).headers();
    for (const [name, value] of Object.entries(EXPECTED_HEADERS)) {
      expect(headers[name], `${name} on ${path}`).toBe(value);
    }
    const policy = headers['content-security-policy'] ?? '';
    for (const rule of EXPECTED_RULES) expect(policy, `policy on ${path}`).toContain(rule);
    expect(policy, `policy on ${path}`).not.toMatch(/\*|unsafe-eval/);
  }
});

test('the policy blocks nothing the page needs', async ({ page, isMobile }) => {
  const blocked = await collectBlocked(page);
  await page.goto('/');
  for (const section of ['work', 'projects', 'expertise', 'benefits']) {
    await page.locator(`#${section}`).scrollIntoViewIfNeeded();
  }
  if (!isMobile) {
    for (const label of ['About', 'Contact']) {
      await page.getByRole('button', { name: label, exact: true }).click();
      await expect(page.getByRole('dialog', { name: label })).toBeVisible();
      await page.keyboard.press('Escape');
    }
    const slider = page.locator('.coverflow-slides-container .swiper');
    await expect(slider.locator('.swiper-pagination-bullet')).toHaveCount(PROJECT_COUNT);
    for (let index = 0; index < PROJECT_COUNT; index += 1) {
      await slider.locator('.swiper-pagination-bullet').nth(index).click();
      const slide = slider.locator('.swiper-slide').nth(index);
      await expect(slide).toHaveClass(/swiper-slide-active/);
      await slide.hover();
      await slide.getByRole('button', { name: /^Open details/ }).click();
      await expect(page.getByRole('dialog').locator('video, img').first()).toBeAttached();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).toHaveCount(0);
    }
  }
  expect(blocked).toEqual([]);
});

test('the policy blocks content from other sites', async ({ page }) => {
  const blocked = await collectBlocked(page);
  await page.goto('/');
  await page.evaluate(() => {
    for (const tag of ['script', 'img', 'video', 'iframe']) {
      const element = document.createElement(tag);
      element.setAttribute('src', `https://example.com/${tag}`);
      document.body.append(element);
    }
  });
  await expect.poll(() => [...blocked].sort()).toEqual([
    // Browsers report only the site for frames.
    'frame-src https://example.com',
    'img-src https://example.com/img',
    'media-src https://example.com/video',
    'script-src-elem https://example.com/script',
  ]);
});
