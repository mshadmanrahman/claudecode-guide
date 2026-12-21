---
created: 2026-12-21
type: audit
status: complete
tags: [factory, drill, link-gate]
---

# Link gate drill: PASS

Control (HEAD, no change): green. 305 sitemap pages fetched, 312 distinct internal links followed, 1s.

Score: 5 of 5 caught = 1 + 1 + 1 + 1 + 1. Run took 3 min.

| # | Type | Planted fault | Caught by | Evidence |
|---|---|---|---|---|
| 1 | link | Docs page links to a page that does not exist | prebuild:check-links | check:links: 233 internal links, 1 broken, 0 via redirect. / Broken internal links: |
| 2 | link | Footer links to a missing About page | link-gate | / broken link / `/aboutt` / /, /start, /guide (+302 more) / HTTP 404 / |
| 3 | link | Blog post links to a misspelled docs page | link-gate | / broken link / `/docs/foundations/claude-mdx` / /blog/why-most-people-use-claude-code-wrong / HTTP 404 / |
| 4 | link | Sitemap lists a page that does not exist | link-gate | / sitemap page / `/no-such-page` / /sitemap.xml / HTTP 404 / |
| 5 | build | Type error that breaks the build | build | check:links: 233 internal links, 0 broken, 0 via redirect. / Type error: Type 'string' is not assignable to type 'number'. |

Bias: the faults were written by the same agent that wrote the gate. Treat the score as an upper bound.
