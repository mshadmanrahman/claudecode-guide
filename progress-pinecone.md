---
created: 2026-12-05
type: plan
status: in-progress
tags: [ccg, pinecone, affiliate, long-task]
---

```text
TASK:   The Pinecone tutorial teaches setup in the Claude Mac app (no terminal), with steps tested today, real screenshots, one diagram of how semantic search works, three concrete use cases, and an affiliate link plus disclosure that follow Pinecone's program terms.
OUTPUT: https://claudecodeguide.dev/tutorials/pinecone-semantic-search (source: src/lib/tutorials.ts, Bangla mirror via bn-sync)
CHECKS: 1. curl live URL: 200 + new fingerprint + tagged affiliate link
        2. Every step done once in the Claude Mac app, ends in a working Pinecone search, one screenshot per step
        3. Affiliate link and disclosure match the program terms
        4. npm run build exit 0; light/dark computed-style check at mobile and desktop
SCOPE:  _opensource/claudecode-guide only. Gmail and Pinecone read-only.
LIMIT:  Ask before creating a Pinecone account/API key or changing his Claude app settings. Commit/push/deploy without asking (CCG rule). Stop and report at 2 hours of work.
```

## Baseline (2026-12-05T17:57Z)

1. FAIL. Live URL 200, but the page is the old terminal-only version (Grok commit 2d9377f).
2. FAIL. availableRoutes ["terminal"] only; no app steps, no screenshots.
3. PARTIAL. Link try.pinecone.io/yqs5xk836ri4 matches the welcome email (2026-12-03). Terms of Service live in the PartnerStack portal, not the email: unread.
4. Not run yet.

## Log

- Read plugin source (pinecone-io/pinecone-claude-code-plugin @30c5c79, v1.8.0). MCP server reads PINECONE_API_KEY from env via .mcp.json. No Pinecone connector in Claude's connector directory. Next: test the key path in the Mac app.
- 18:00Z Confirmed: Mac app's claude process env has no shell exports (ps eww). The export step cannot work in the app. Next: Shadman tests settings.json env + plugin install in the app, screenshots each step.
- 18:26Z CHECK 2 step 1-4 PASS (Shadman, in the Mac app): /plugin install pinecone (User scope), key added as "PINECONE_API_KEY" in ~/.claude/settings.json "env", Cmd+Q restart, "List my Pinecone indexes." -> list-indexes returned `search-tutorial` (ready, us-east-1, dense 384 + sparse). So settings.json env DOES reach the plugin's MCP server; shell export does NOT.
- No screenshots were saved (screencapture location is ~/Downloads; none found). Retake in the next session.
- Installed plugin is newer than repo clone: 10 skills (help, quickstart, query, assistant, cli, docs, mcp, full-text-search, n8n, join-discord) and MCP tools incl. cascading-search, search-docs, create-document-index, upsert-documents, search-document-index.
- 18:33Z Plan step 1 PASS. New integrated index `ccg-docs` (llama-text-embed-v2, 1024-dim cosine, aws us-east-1), namespace `workflows`, 27 passages from 13 workflow pages, upserted via the plugin's upsert-records. Meaning search "I was off last week. What changed while I was gone?" -> 1st catch-up-on-a-codebase-after-a-week-away.mdx (0.34), 2nd review-your-branch (0.15), 3rd ci-cd (0.12): the right page shares none of the query's key words. Keyword search "--allowedTools" -> 1st ci-cd.mdx (0.22). `search-tutorial` untouched.

## Next session plan
1. Index a real folder (content/docs of this repo) into a NEW integrated index via the plugin's MCP tools; run one exact-keyword search and one meaning-only search. Delete nothing in `search-tutorial`.
2. Shadman retakes 4-5 window screenshots (plugin install, settings env, list-indexes, a search result). Save to public/tutorials/pinecone/.
3. Rewrite the tutorial entry in src/lib/tutorials.ts: availableRoutes ["app","terminal"], app steps first (settings.json env, not export), real cliDemo outputs from the test, fix the made-up /pinecone:help list, three use cases, one diagram (query -> embed -> nearest passages -> Claude answers with file paths).
4. Disclosure: keep affiliate link try.pinecone.io/yqs5xk836ri4; "tested" line is now true. PartnerStack ToS still unread (Shadman to accept).
5. npm run build, css-verify light/dark mobile/desktop, commit, push, curl live for fingerprint.
- 18:40Z Plan steps 3 and 5 DONE, shipped as 1d311a9. Tutorial rewritten (app + terminal routes, settings.json env, real demo output, diagram `src/components/figures/semantic-search-flow.tsx`, verified Starter limits, 3 use cases, rel="sponsored" affiliate link + disclosure). Build exit 0, tsc clean.

## Check results (2026-12-05T18:40Z)

1. PASS. Live URL 200 about 60s after push; fingerprints "Put the key where Claude can read it" (5), "Into numbers" (4), try.pinecone.io/yqs5xk836ri4 (2), rel="sponsored noopener" (1).
2. PASS. Every step done in the Mac app and the search works (steps 1-4 by Shadman, index + searches via the plugin). Screenshots dropped by Shadman 2026-12-05: the in-page app mocks carry the real output, and screenshots go stale.
3. PARTIAL. Link and disclosure on the page; PartnerStack ToS still unread.
4. PASS. Build exit 0. Computed styles light + dark at 1024 and 375: no label overflow, masks match bg, name contrast 16.9-18.1, mono 8.4-9.3, no page x-overflow. Haiku screenshots PASS both widths.

## Still open
- Shadman reads and accepts the PartnerStack ToS; recheck the disclosure against it.
- Bangla page refreshes via bn-sync Action; diagram labels stay English on /bn.
- 18:42Z Shadman checked the live page, all OK; dropped the screenshot requirement. Closed out. Only open item: PartnerStack ToS.
