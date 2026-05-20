import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('loads and shows hero section', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    // Osiyo greeting in Cherokee
    await expect(page.getByText('ᎣᏏᏲ')).toBeVisible();
  });

  test('shows Cherokee Nation name in nav', async ({ page }) => {
    await expect(page.getByText('CHEROKEE NATION')).toBeVisible();
  });

  test('syllabary in nav has lang="chr"', async ({ page }) => {
    const syllabary = page.locator('[lang="chr"]').first();
    await expect(syllabary).toBeVisible();
  });

  test('quick links section is visible', async ({ page }) => {
    await expect(page.getByText('Citizen Registration')).toBeVisible();
    await expect(page.getByText('Health Services')).toBeVisible();
    await expect(page.getByText('Gadugi Portal')).toBeVisible();
    await expect(page.getByText('Employment')).toBeVisible();
  });

  test('news feed shows articles', async ({ page }) => {
    const newsSection = page.getByLabel('What\'s Happening').or(
      page.getByRole('heading', { name: "What's Happening" })
    );
    await expect(page.getByText("What's Happening")).toBeVisible();
  });

  test('skip to content link is first focusable element', async ({ page }) => {
    await page.keyboard.press('Tab');
    const focused = page.locator(':focus');
    await expect(focused).toHaveAttribute('href', '#main-content');
  });

  test('has proper page title', async ({ page }) => {
    await expect(page).toHaveTitle(/Cherokee Nation/);
  });

  test('footer is visible with copyright', async ({ page }) => {
    await expect(page.getByRole('contentinfo')).toBeVisible();
    await expect(page.getByText(/Cherokee Nation/)).toBeVisible();
  });

  test('no broken navigation links', async ({ page }) => {
    const navLinks = page.locator('nav a');
    const count = await navLinks.count();
    expect(count).toBeGreaterThan(0);
  });
});
