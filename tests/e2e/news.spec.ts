import { test, expect } from '@playwright/test';

test.describe('News pages', () => {
  test('news listing page loads', async ({ page }) => {
    await page.goto('/news');
    await expect(page.getByRole('heading', { name: 'News & Announcements' })).toBeVisible();
  });

  test('news listing shows articles', async ({ page }) => {
    await page.goto('/news');
    const cards = page.locator('article, [data-testid="news-card"]');
    // At least some cards from mock data
    await expect(page.getByRole('heading', { level: 3 }).first()).toBeVisible();
  });

  test('category filter links exist', async ({ page }) => {
    await page.goto('/news');
    await expect(page.getByRole('link', { name: 'Health' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Culture' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Government' })).toBeVisible();
  });

  test('category filter navigates with URL param', async ({ page }) => {
    await page.goto('/news');
    await page.getByRole('link', { name: 'Health' }).click();
    await expect(page).toHaveURL(/category=Health/);
  });

  test('article page loads from mock data', async ({ page }) => {
    await page.goto('/news/news-001');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('link', { name: /Back to News/i })).toBeVisible();
  });

  test('article page has breadcrumb', async ({ page }) => {
    await page.goto('/news/news-001');
    await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible();
  });
});
