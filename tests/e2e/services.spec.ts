import { test, expect } from '@playwright/test';

test.describe('Services pages', () => {
  test('services page loads with all services', async ({ page }) => {
    await page.goto('/services');
    await expect(page.getByRole('heading', { name: 'All Services' })).toBeVisible();
  });

  test('service tiles are visible', async ({ page }) => {
    await page.goto('/services');
    await expect(page.getByText('Health Services')).toBeVisible();
    await expect(page.getByText('Citizenship Registration')).toBeVisible();
  });

  test('search input filters tiles', async ({ page }) => {
    await page.goto('/services');
    const searchInput = page.getByRole('searchbox');
    await searchInput.fill('health');
    await expect(page.getByText('Health Services')).toBeVisible();
  });

  test('category filter button filters tiles', async ({ page }) => {
    await page.goto('/services');
    await page.getByRole('button', { name: 'Health' }).click();
    // After filtering, non-health items shouldn't appear
    const count = await page.locator('li').filter({ hasText: 'Cherokee Language' }).count();
    expect(count).toBe(0);
  });

  test('service detail page loads', async ({ page }) => {
    await page.goto('/services/health');
    await expect(page.getByRole('heading', { name: 'Health Services' })).toBeVisible();
    await expect(page.getByRole('link', { name: /All Services/i })).toBeVisible();
  });

  test('Cherokee syllabary visible on service tile', async ({ page }) => {
    await page.goto('/services');
    const syllabary = page.locator('[lang="chr"]').first();
    await expect(syllabary).toBeVisible();
  });
});
