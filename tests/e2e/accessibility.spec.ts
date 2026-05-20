import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const ROUTES = [
  { path: '/', name: 'Homepage' },
  { path: '/news', name: 'News listing' },
  { path: '/news/news-001', name: 'News article' },
  { path: '/events', name: 'Events listing' },
  { path: '/services', name: 'Services' },
  { path: '/government', name: 'Government' },
  { path: '/culture', name: 'Culture' },
  { path: '/visit', name: 'Visit' },
  { path: '/employment', name: 'Employment' },
];

for (const route of ROUTES) {
  test(`${route.name} (${route.path}) passes axe-core accessibility audit`, async ({
    page,
  }) => {
    await page.goto(route.path);

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();

    // Report violations for debugging
    if (results.violations.length > 0) {
      const summary = results.violations.map((v) =>
        `[${v.impact}] ${v.id}: ${v.description}\n  ${v.nodes.map(n => n.html).join('\n  ')}`
      ).join('\n\n');
      console.error(`Accessibility violations on ${route.path}:\n${summary}`);
    }

    expect(results.violations).toEqual([]);
  });
}

test('Cherokee syllabary elements have lang="chr"', async ({ page }) => {
  await page.goto('/');
  const elements = page.locator('[lang="chr"]');
  const count = await elements.count();
  expect(count).toBeGreaterThan(0);
});

test('all images have non-empty alt text', async ({ page }) => {
  await page.goto('/');
  const images = page.locator('img');
  const count = await images.count();

  for (let i = 0; i < count; i++) {
    const img = images.nth(i);
    const alt = await img.getAttribute('alt');
    const role = await img.getAttribute('role');
    // Decorative images should have role="presentation" or empty alt
    if (role !== 'presentation') {
      expect(alt, `Image at index ${i} missing meaningful alt text`).toBeTruthy();
    }
  }
});
