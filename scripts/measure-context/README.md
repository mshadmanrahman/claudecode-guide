# Context overhead test

Measures how many tokens Claude Code sends before you type, and what a
CLAUDE.md, a rule file, a skill, a subagent or an MCP server adds.

The results on the site are in `public/data/claude-code-context-overhead.json`
and are written up at `/docs/tests/context-overhead`.

## Check your own setup in one minute

You do not need this script for that. In any project folder:

```bash
claude -p "/context"              # your real number, with everything you have installed
claude --safe-mode -p "/context"  # the same folder with CLAUDE.md, skills, plugins and MCP servers off
```

The difference between the two totals is what your setup adds to every request.

## Rerun the whole table

```bash
# 1. Install the MCP servers the test connects to (any empty folder works)
mkdir ~/ccg-mcp && cd ~/ccg-mcp && npm init -y
npm install @modelcontextprotocol/server-filesystem @modelcontextprotocol/server-memory \
  @modelcontextprotocol/server-sequential-thinking @upstash/context7-mcp \
  @playwright/mcp chrome-devtools-mcp

# 2. From the repository root
export ANTHROPIC_API_KEY=...   # or ANTHROPIC_AUTH_TOKEN / ANTHROPIC_BASE_URL for a gateway
node scripts/measure-context/measure.mjs --mcp-dir ~/ccg-mcp --out public/data/claude-code-context-overhead.json
```

- Each scenario runs with an empty `HOME` and an empty project folder under
  `~/ccg-measure-work`, so your own CLAUDE.md, skills and plugins are not counted.
  That empty `HOME` has no login, which is why the script needs an API key or a gateway.
- Each scenario makes one request with the prompt `Reply with the single word: ok`.
  The 42 scenarios cost us about 2 US dollars in total at list prices, most of it
  the rows that turn tool search off.
- `--only <group>` reruns one group (`baseline`, `claude-md`, `templates`, `where`,
  `skills`, `agents`, `mcp`) and replaces only those rows in the output file.
- `--model <alias>` changes the model for every group except `baseline`.
- `--reparse <file>` re-reads the saved `/context` output without calling Claude.

## What the two numbers mean

- `context.total` is what `/context` prints. Claude Code labels it an estimate,
  and it rounds to 100 tokens.
- `request.firstRequestInputTokens` is what the API reported for the request:
  uncached input plus cache writes plus cache reads. The write-up uses this one
  for every "adds N tokens" figure, as the difference from the empty-folder row.

## Fixtures

`fixtures/template-*.md` are the four CLAUDE.md templates published under
`/docs/templates`. The size ladder (100 to 5,000 words) takes the first N words
of those four files, repeating them when it runs out.
