import { test, expect, expectPageRendered } from './fixtures';

// Each public route with text that only appears once the page has loaded its content.
const pages: [string, RegExp][] = [
  ['/', /Your Garden\. Their Expertise/],
  ['/terms', /Terms and Conditions for GreenPages/],
  ['/privacy', /Privacy Policy for GreenPages/],
  ['/cookies', /Cookies Policy for GreenPages/],
  ['/contact', /Send/],
  ['/categories', /Landscape design/],
  ['/categories/landscaping', /Landscape design and installation/],
  ['/category/lob-1', /Landscaping|Category Not Found/],
  ['/search?zipCode=30312&distance=25', /Evergreen Landscapes/],
  ['/business/location-1', /Evergreen Landscapes/],
  ['/greenpro/profile/producer-1/location-1', /Evergreen Landscapes/],
  ['/login', /Sign in to your account/],
  ['/unauthorized', /Access Denied/],
  ['/og-generator', /Generat/],
  ['/subscribers', /Green Industry/],
  ['/subscribers/about', /About the Green Industry/],
  ['/subscribers/signup?plan=sub-1', /Business Name/],
  ['/subscribers/signup/confirmation?producerId=producer-1', /Evergreen Landscapes/],
  ['/subscribers/signup/payment?producerId=producer-1', /Complete Your Subscription/],
  ['/subscribers/subscribe', /Featured Listing/],
  ['/subscribers/subscription-features', /Feature/],
  ['/subscribers/pricing', /Featured Listing/],
  ['/subscribers/contact', /Send/],
  ['/subscribers/categories', /Landscape design/],
  ['/subscribers/categories/landscaping', /Landscaping/],
  ['/classifieds', /Used Riding Mower/],
  ['/classifieds/samples', /Enhanced/],
  ['/classifieds/equipment', /Used Riding Mower/],
  ['/classifieds/create', /Post a Classified Ad/],
  ['/classifieds/uploadimages/classified-1', /[Uu]pload/],
  ['/classifieds/payment/classified-1', /Used Riding Mower/],
  ['/classifieds/payment/confirmation/classified-1?paymentSuccess=true', /Payment Successful/],
  ['/classifieds/categories', /Mowers and tools/],
  ['/classifieds/detail/classified-1', /Used Riding Mower/],
];

for (const [path, text] of pages) {
  test(`loads ${path}`, async ({ page }) => {
    await page.goto(path);
    await expectPageRendered(page);
    await expect(page.getByText(text).filter({ visible: true }).first()).toBeVisible();
  });
}

test('signed-out visitors are sent from the dashboard to login', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page).toHaveURL(/\/login$/);
});

test('searches by zip code from the home page', async ({ page }) => {
  await page.goto('/');
  await page.locator('#zipCode').fill('30312');
  await page.locator('form').getByRole('button', { name: /search/i }).click();
  await expect(page).toHaveURL(/\/search\?zipCode=30312&distance=25/);
  await expect(page.getByText('Evergreen Landscapes').first()).toBeVisible();
});

test('search form keeps a custom distance from the URL', async ({ page }) => {
  await page.goto('/search?zipCode=30312&distance=40');
  if (!(await page.locator('#zipCode').isVisible())) {
    await page.getByRole('button', { name: /search|modify|refine/i }).first().click();
  }
  await expect(page.locator('input[type=number]')).toHaveValue('40');
});

test('category page preselects its category in the classifieds search', async ({ page }) => {
  await page.goto('/classifieds/equipment');
  await expect(page.getByRole('combobox').nth(1)).toContainText('Equipment');
});

test('classified search and reset keep the form in step', async ({ page }) => {
  await page.goto('/classifieds');
  await page.locator('#zipCode').fill('30312');
  await page.getByRole('button', { name: 'Search', exact: false }).last().click();
  await expect(page.locator('#zipCode')).toHaveValue('30312');
  await page.getByRole('button', { name: /reset|clear/i }).click();
  await expect(page.locator('#zipCode')).toHaveValue('');
});

test('classified payment pre-fills and keeps edited billing details', async ({ page }) => {
  await page.goto('/classifieds/payment/classified-1');
  const firstName = page.locator('#firstName');
  await expect(firstName).toHaveValue('Pat');
  await firstName.fill('Sam');
  await page.locator('#lastName').fill('Buyer');
  await expect(firstName).toHaveValue('Sam');
});

test('new ad form selects the default package', async ({ page }) => {
  await page.goto('/classifieds/create');
  await expect(page.getByText('Enhanced').first()).toBeVisible();
});
