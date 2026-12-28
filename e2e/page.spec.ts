import { AxeBuilder } from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('a saved theme overrides the system theme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Light mode' }).click();
  await page.reload();

  await expect(page.locator('body')).toHaveCSS(
    'background-color',
    'rgb(240, 240, 240)'
  );
  await expect(page.getByRole('button', { name: 'Dark mode' })).toBeVisible();
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`has no accessibility problems in ${colorScheme} mode`, async ({
    page
  }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('/');
    const { violations } = await new AxeBuilder({ page }).analyze();

    expect(violations).toEqual([]);
  });
}
