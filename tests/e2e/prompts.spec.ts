import { expect, test } from '@playwright/test';
import { PROMPTS } from '../../src/data/prompts';

test('each prompt displays and copies its own full text', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/prompts/');

  expect(PROMPTS).toHaveLength(24);
  expect(new Set(PROMPTS.map(({ body }) => body)).size).toBe(24);
  await expect(page.locator('.prompt-index > li')).toHaveCount(24);

  for (const { id, title, body } of PROMPTS) {
    const row = page.locator(`#${id}`);
    const toggle = row.getByRole('button', { expanded: false });
    await expect(toggle).toContainText(title);
    await toggle.click();
    await expect.poll(() => row.locator('pre').textContent(), { message: `${id} displayed text` }).toBe(body);
    await row.getByRole('button', { name: 'Copy prompt' }).click();
    await expect(row.getByRole('button', { name: '✓ Copied' })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText()), `${id} clipboard text`).toBe(body);
  }
});

test('prompt fragments open the right row on arrival and after filtering', async ({ page }) => {
  await page.goto('/prompts/#at-16');
  const first = page.locator('#at-16');
  await expect(first.getByRole('button').first()).toHaveAttribute('aria-expanded', 'true');
  await expect(first.getByRole('button').first()).toBeInViewport();

  await page.getByRole('button', { name: '14a', exact: true }).click();
  await expect(page.locator('.prompt-index > li')).toHaveCount(1);
  await expect(first).toBeVisible();
  await expect(page.locator('#at-17')).toHaveCount(0);

  await page.getByRole('textbox', { name: 'Search prompts' }).fill('no such prompt');
  await expect(page.getByText('No prompts match these filters.')).toBeVisible();
  await page.evaluate(() => { location.hash = 'at-17'; });

  const next = page.locator('#at-17');
  await expect(next.getByRole('button').first()).toHaveAttribute('aria-expanded', 'true');
  await expect(next.getByRole('button').first()).toBeInViewport();
  await expect(first.getByRole('button').first()).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByRole('textbox', { name: 'Search prompts' })).toBeEmpty();
  await expect(page.locator('.prompt-index > li')).toHaveCount(24);

  await page.goto('/prompts/#at-15');
  await page.reload();
  await expect(page.locator('.prompt-index > li')).toHaveCount(24);
  await expect(page.locator('.prompt-index [aria-expanded="true"]')).toHaveCount(0);
});
