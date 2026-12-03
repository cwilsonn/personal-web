// axe-core scans of every prerendered page. Routes come from the generated output (every index.html under
// .output/public), so a new page is scanned without touching this file.
// A serious or critical violation fails the run unless ALLOWED lists it; minor and moderate ones are reported only.
import { readdirSync } from 'node:fs'
import { relative, resolve, sep } from 'node:path'
import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']
const FAILING_IMPACTS = new Set(['serious', 'critical'])

// Known violations, tolerated until decided. Each entry names one rule and a substring of the offending nodes'
// HTML, so a new instance elsewhere still fails. Every entry must point at an open mdpm task; delete it once decided.
const ALLOWED: { rule: string, html?: string, why: string }[] = []

const publicDir = resolve(import.meta.dirname, '../../.output/public')
const routes = readdirSync(publicDir, { recursive: true, withFileTypes: true })
  .filter(e => e.isFile() && e.name === 'index.html')
  .map(e => `/${relative(publicDir, e.parentPath).split(sep).join('/')}`.replace(/\/$/, '') || '/')
  .sort()

test('routes were found in the generated output', () => {
  expect(routes).toContain('/')
})

for (const route of routes) {
  test(`axe: ${route}`, async ({ page }) => {
    await page.goto(route)
    await page.waitForFunction(() => !!(document.querySelector('#__nuxt') as { __vue_app__?: unknown } | null)?.__vue_app__)

    const { violations, passes, incomplete } = await new AxeBuilder({ page }).withTags(TAGS).analyze()
    // Guard against scanning an empty shell (e.g. the 404 fallback): a real page passes dozens of rules.
    expect(passes.length).toBeGreaterThan(20)
    await expect(page.locator('main h1')).toBeVisible()
    if (incomplete.length) console.warn(`[a11y] ${incomplete.length} rule(s) need manual review on ${route}: ${incomplete.map(i => i.id).join(', ')}`)
    const report = violations.map(v => ({
      rule: v.id,
      impact: v.impact,
      help: v.help,
      allowed: v.nodes.every(n => ALLOWED.some(a => a.rule === v.id && (!a.html || n.html.includes(a.html)))),
      targets: v.nodes.map(n => n.target.join(' ')),
      html: v.nodes.map(n => n.html.slice(0, 300))
    }))
    await test.info().attach(`axe${route.replaceAll('/', '_')}.json`, {
      body: JSON.stringify(report, null, 2),
      contentType: 'application/json'
    })
    for (const r of report.filter(r => !FAILING_IMPACTS.has(r.impact ?? '') || r.allowed)) {
      console.warn(`[a11y] ${r.allowed ? 'allowed' : r.impact} ${r.rule} on ${route}: ${r.targets.length} node(s)`)
    }

    const failing = report.filter(r => FAILING_IMPACTS.has(r.impact ?? '') && !r.allowed)
    expect(failing, JSON.stringify(failing, null, 2)).toEqual([])
  })
}
