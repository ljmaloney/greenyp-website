import { test, expect, expectPageRendered } from './fixtures';

const q = '?producerId=producer-1';

const dashboard: [string, RegExp][] = [
  ['/dashboard', /Evergreen Landscapes/],
  [`/dashboard/contacts${q}`, /Robin/],
  [`/dashboard/locations${q}`, /Main Office/],
  [`/dashboard/products${q}`, /Red Maple/],
  [`/dashboard/services${q}`, /Lawn mowing/],
  [`/dashboard/authorized-users${q}`, /robin\.green/],
  [`/dashboard/photo-gallery${q}`, /Photo Gallery/],
  ['/dashboard/analytics', /Analytics/],
  ['/dashboard/subscription', /Featured Listing/],
  ['/dashboard/payment', /Payment Information/],
  [`/dashboard/invoices${q}`, /INV-1001/],
];

const admin: [string, RegExp][] = [
  ['/admin', /Admin/],
  ['/admin/users', /Users/],
  ['/admin/subscribers', /Subscribers/],
  ['/admin/classifieds', /Classifieds/],
  ['/admin/invoices', /Invoices/],
  ['/admin/permissions', /Permissions/],
  ['/admin/settings', /Settings/],
];

for (const [role, pages] of [['GreenPages-Subscriber', dashboard], ['GreenPages-Admin', admin]] as const) {
  for (const [path, text] of pages) {
    test(`${role} loads ${path}`, async ({ page, signIn }) => {
      await signIn(role);
      await page.goto(path);
      await expectPageRendered(page);
      await expect(page.getByRole('main').getByText(text).filter({ visible: true }).first()).toBeVisible();
    });
  }
}

test('subscribers cannot open admin pages', async ({ page, signIn }) => {
  await signIn('GreenPages-Subscriber');
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/unauthorized$/);
});
