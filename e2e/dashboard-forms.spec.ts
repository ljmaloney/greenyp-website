import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';

const q = '?producerId=producer-1';
const editButton = (scope: Page | Locator) => scope.locator('button:has(svg.lucide-square-pen)').first();

test.beforeEach(async ({ signIn }) => {
  await signIn('GreenPages-Subscriber');
});

test('edit product form loads the product and keeps edits', async ({ page, api }) => {
  api.allowWrite('PUT', /product/);
  await page.goto(`/dashboard/products${q}`);
  await editButton(page.getByRole('main')).click();
  const dialog = page.getByRole('dialog');
  const name = dialog.locator('input[value="Red Maple"]');
  await expect(name).toBeVisible();
  await name.fill('Sugar Maple');
  await dialog.getByRole('button', { name: 'Update Product' }).click();
  await expect(dialog).toBeHidden();
  expect(api.writes).toHaveLength(1);
  expect(api.writes[0].body).toMatchObject({ productId: 'product-1', name: 'Sugar Maple', price: 89.5 });
});

test('edit service form loads the service and keeps edits', async ({ page, api }) => {
  api.allowWrite('PUT', /service/);
  await page.goto(`/dashboard/services${q}`);
  await editButton(page.getByRole('main')).click();
  const dialog = page.getByRole('dialog');
  const title = dialog.locator('input[value="Lawn mowing"]');
  await expect(title).toBeVisible();
  await title.fill('Lawn care');
  await dialog.getByRole('button', { name: 'Update Service' }).click();
  await expect(dialog).toBeHidden();
  expect(api.writes[0].body).toMatchObject({ serviceId: 'service-1', shortDescription: 'Lawn care', minServicePrice: 50 });
});

test('product and service groups can be collapsed', async ({ page }) => {
  await page.goto(`/dashboard/products${q}`);
  await expect(page.getByRole('heading', { name: 'Red Maple' })).toBeVisible();
  await page.getByRole('heading', { name: 'Main Office' }).click();
  await expect(page.getByRole('heading', { name: 'Red Maple' })).toBeHidden();
  await page.goto(`/dashboard/services${q}`);
  await expect(page.getByRole('heading', { name: 'Lawn mowing' })).toBeVisible();
  await page.getByRole('heading', { name: 'Main Office' }).click();
  await expect(page.getByRole('heading', { name: 'Lawn mowing' })).toBeHidden();
});

for (const [kind, path] of [['Product', 'products'], ['Service', 'services']]) {
  test(`add ${kind} preselects the location it was opened from`, async ({ page }) => {
    await page.goto(`/dashboard/${path}${q}`);
    await page.locator('button:has(svg.lucide-plus)').first().click();
    await expect(page.getByRole('dialog').getByText('Main Office').first()).toBeVisible();
  });
}

test('edit authorized user form loads the user', async ({ page }) => {
  await page.goto(`/dashboard/authorized-users${q}`);
  await editButton(page.getByRole('main')).click();
  await expect(page.getByRole('dialog').locator('input[value="robin.green"]')).toBeVisible();
  await expect(page.getByRole('dialog').locator('input[value="robin@example.com"]')).toBeVisible();
});

test('edit business profile saves the changed name', async ({ page, api }) => {
  api.allowWrite('PUT', /^\/account\//);
  await page.goto('/dashboard');
  await editButton(page.getByRole('main')).click();
  const dialog = page.getByRole('dialog');
  await dialog.locator('input[value="Evergreen Landscapes"]').fill('Evergreen Gardens');
  await dialog.getByRole('button', { name: 'Save Changes' }).click();
  await expect(dialog).toBeHidden();
  expect(api.writes[0].body).toMatchObject({
    producerRequest: { businessName: 'Evergreen Gardens', subscriptionId: 'sub-2', keywords: 'lawn, trees', narrative: 'Family-owned landscapers.' },
  });
});

test('location hours load, and a changed time is saved', async ({ page, api }) => {
  api.allowWrite('PUT', /\/producer\/location\/hours/);
  await page.goto(`/dashboard/locations${q}`);
  await page.getByRole('button', { name: 'Manage' }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByText('8:00 AM - 6:00 PM')).toBeVisible();
  await editButton(dialog).click();
  const row = dialog.locator('.divide-y');
  const selects = row.getByRole('combobox');
  await expect(selects).toHaveText(['8', '00', 'AM', '6', '00', 'PM']);
  await selects.nth(0).click();
  await page.getByRole('option', { name: '10', exact: true }).click();
  await expect(selects).toHaveText(['10', '00', 'AM', '6', '00', 'PM']);
  await selects.nth(3).click();
  await page.getByRole('option', { name: '7', exact: true }).click();
  await row.getByRole('button', { name: 'Save' }).click();
  await expect.poll(() => api.writes.length).toBe(1);
  expect(api.writes[0].body).toMatchObject({ dayOfWeek: 'MONDAY', openTime: '10:00 AM', closeTime: '07:00 PM' });
});

test('editing a location keeps its opening hours', async ({ page, api }) => {
  api.allowWrite('PUT', /^\/producer\/location$/);
  await page.goto(`/dashboard/locations${q}`);
  await editButton(page.getByRole('main')).click();
  const dialog = page.getByRole('dialog');
  await dialog.locator('input[value="Main Office"]').fill('Head Office');
  await dialog.getByRole('button', { name: /save|update/i }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByRole('heading', { name: 'Head Office' })).toBeVisible();
  await page.getByText('Hours of Operation').click();
  await expect(page.getByText(/8:00 AM/).first()).toBeVisible();
});

test('new location hours are added', async ({ page, api }) => {
  api.allowWrite('POST', /\/producer\/location\/hours/);
  await page.goto(`/dashboard/locations${q}`);
  await page.getByRole('button', { name: 'Manage' }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByRole('button', { name: 'Add Operating Hours' }).click();
  const selects = dialog.getByRole('combobox');
  for (const [index, option] of [[0, 'Tuesday'], [1, '9'], [2, '30'], [4, '5'], [5, '00']] as const) {
    await selects.nth(index).click();
    await page.getByRole('option', { name: option, exact: true }).click();
  }
  await dialog.getByRole('button', { name: 'Add Hours' }).click();
  await expect.poll(() => api.writes.length).toBe(1);
  expect(api.writes[0].body).toMatchObject({ dayOfWeek: 'TUESDAY', openTime: '09:30 AM', closeTime: '05:00 PM' });
});

test('payment form can be enabled and keeps edits', async ({ page }) => {
  await page.goto('/dashboard/payment');
  await page.getByRole('button', { name: 'Update Payment Method' }).first().click();
  await page.locator('#address').fill('2 Garden Way');
  await page.locator('#city').fill('Decatur');
  await expect(page.locator('#address')).toHaveValue('2 Garden Way');
});

test('invoices search the last year by default', async ({ page }) => {
  const request = page.waitForRequest(/\/invoice\/producer\/producer-1\/search/);
  await page.goto(`/dashboard/invoices${q}`);
  const params = new URL((await request).url()).searchParams;
  const days = (Date.parse(params.get('endDate')!) - Date.parse(params.get('startDate')!)) / 86_400_000;
  expect(days).toBeGreaterThanOrEqual(364);
  expect(days).toBeLessThanOrEqual(367);
});
