import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Fail the build on serious/critical WCAG 2 A/AA violations. Tune the impact
// filter or `.disableRules([...])` if a known, accepted issue is blocking.
const PAGES = ['/', '/cited/', '/about/', '/prompts/', '/faq/', '/privacy/', '/ai-books-for-cmos/', '/cmos-writing-about-agentic-ai/', '/ai-marketing-experts/', '/404.html'];

for (const path of PAGES) {
  test(`no serious/critical accessibility violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    const serious = violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious',
    );
    const summary = serious.map((v) => `${v.id} (${v.impact}) ×${v.nodes.length}`);
    expect(serious, summary.join('\n')).toEqual([]);
  });
}
