// Lighthouse CI over the generated static site. Budgets come from the plan (plan-rewrite, Standards):
// 95+ in all four categories on every prerendered route, LCP < 1.5s, CLS < 0.05.
// Reports go to .lighthouseci/ (uploaded as a CI artifact), never to public temporary storage.
module.exports = {
  ci: {
    collect: {
      staticDistDir: '.output/public',
      // Nitro's SPA fallback shells: no content of their own, so they'd only score the empty app shell.
      autodiscoverUrlBlocklist: ['/200.html', '/404.html'],
      numberOfRuns: 3
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.95, aggregationMethod: 'median-run' }],
        'categories:accessibility': ['error', { minScore: 0.95, aggregationMethod: 'median-run' }],
        'categories:best-practices': ['error', { minScore: 0.95, aggregationMethod: 'median-run' }],
        'categories:seo': ['error', { minScore: 0.95, aggregationMethod: 'median-run' }],
        'largest-contentful-paint': ['error', { maxNumericValue: 1500, aggregationMethod: 'median-run' }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.05, aggregationMethod: 'median-run' }]
      }
    },
    upload: {
      target: 'filesystem',
      outputDir: '.lighthouseci'
    }
  }
}
