import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import * as data from './mockData';

const LINK_URL = 'https://www.example.com/landscaping';
const LINK_TEXT = 'our website';

const editor = (page: Page) => page.locator('.greenyp-mdx');
const editable = (page: Page) => page.locator('.greenyp-mdx [contenteditable="true"]');

/** Types some text, selects it and adds a link to it through the editor's link dialog. */
const addLink = async (page: Page, url: string) => {
  const content = editable(page);
  await content.click();
  await page.keyboard.type(LINK_TEXT);
  await page.keyboard.press('ControlOrMeta+A');
  await editor(page).getByRole('button', { name: /create link/i }).click();
  await page.getByRole('textbox', { name: 'URL', exact: true }).fill(url);
  await page.getByRole('button', { name: 'Set URL' }).click();
};

const fillContactForm = async (page: Page) => {
  await page.getByRole('combobox').first().click();
  await page.getByRole('option', { name: 'Request more information' }).click();
  await page.getByPlaceholder('Enter your company name').fill('Evergreen Landscapes');
  await page.getByPlaceholder('Enter your full name').fill('Robin Green');
  await page.getByPlaceholder('Enter your email').fill('robin@example.com');
  await page.getByPlaceholder("What's this about?").fill('Website question');
};

test.describe('MDXEditor links', () => {
  test('accepts a valid web link and sends it as Markdown', async ({ page, api }) => {
    api.allowWrite('POST', /^\/email\/contact$/, { status: 202, body: null });
    await page.goto('/contact');
    await fillContactForm(page);
    await addLink(page, LINK_URL);

    await page.getByRole('button', { name: 'Send Message' }).click();
    await expect.poll(() => api.writes.length).toBe(1);

    const [write] = api.writes;
    expect(write.path).toBe('/email/contact');
    expect((write.body as { message: string }).message).toContain(`[${LINK_TEXT}](${LINK_URL})`);
  });

  test('renders a link added in the editor as a clickable anchor', async ({ page }) => {
    await page.goto('/contact');
    await addLink(page, LINK_URL);

    const link = editable(page).getByRole('link', { name: LINK_TEXT });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', LINK_URL);
  });

  test('does not accept an unsafe javascript: link', async ({ page }) => {
    await page.goto('/contact');
    await addLink(page, 'javascript:alert(1)');

    await expect(editable(page).locator('a')).toHaveCount(0);
  });
});

test.describe('Markdown link rendering', () => {
  test('shows a Markdown link in a business description as a clickable link', async ({ page }) => {
    const narrative = `Family-owned landscapers. Visit [${LINK_TEXT}](${LINK_URL}) today.`;
    await page.route(/\/producer\/profile\/[^/]+$/, (route) =>
      route.fulfill({
        headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' },
        json: { response: { ...data.profile, businessNarrative: narrative }, errorMessageApi: null },
      }),
    );

    await page.goto('/business/location-1');
    const link = page.getByRole('link', { name: LINK_TEXT });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', LINK_URL);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
  });

  test('strips an unsafe javascript: link from a business description', async ({ page }) => {
    const narrative = 'Family-owned landscapers. [click me](javascript:alert(1))';
    await page.route(/\/producer\/profile\/[^/]+$/, (route) =>
      route.fulfill({
        headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' },
        json: { response: { ...data.profile, businessNarrative: narrative }, errorMessageApi: null },
      }),
    );

    await page.goto('/business/location-1');
    await expect(page.getByText('click me')).toBeVisible();
    await expect(page.locator('a[href^="javascript:"]')).toHaveCount(0);
  });
});
