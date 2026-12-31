# Office jobs on four models

Runs the same seven office jobs on Haiku, Sonnet, Opus and Fable through
Claude Code, and records time, tokens, list-price cost and an automatic score.

The results on the site are in `public/data/claude-models-office-jobs.json`
and are written up at `/docs/tests/models-office-jobs`.

## Run it

```bash
export ANTHROPIC_API_KEY=...   # or ANTHROPIC_AUTH_TOKEN / ANTHROPIC_BASE_URL for a gateway
node scripts/model-jobs/run.mjs --out public/data/claude-models-office-jobs.json

# A cheaper first try: one model, one run, one job
node scripts/model-jobs/run.mjs --models haiku --runs 1 --jobs sales-csv
```

- Every run starts with an empty `HOME` and a fresh folder under `~/ccg-jobs-work`
  that holds only that job's files. The empty `HOME` has no login, which is why
  the script needs an API key or a gateway.
- The full set is 7 jobs x 4 models x 3 runs = 84 runs. It cost us about
  5 US dollars at list prices, more than half of it on Fable.
- `--jobs a,b` reruns some jobs and replaces only their rows in the output file.
- Claude may read files and run shell commands in the job folder
  (`--allowedTools Read Bash Glob Grep`). Web tools are off.

## The jobs

| Job | Files | Checks |
|---|---|---|
| `action-items` | a 780-word meeting transcript | 14 action items: owner, task and final due date |
| `sales-csv` | a 240-row CSV | 4 regional totals, top product, best month, refund count |
| `handbook-qa` | a 1,000-word handbook, 10 questions | 8 facts and 2 questions the handbook does not answer |
| `email-rewrite` | a 300-word email | length, 6 facts kept, 2 banned things absent |
| `invoice-extract` | 12 documents (11 invoices, 1 credit note) in several languages and formats | 5 fields per document |
| `policy-cases` | the same handbook, 12 edge cases | 12 answers that need two rules or a boundary |
| `reconcile` | a ledger and a bank statement | 11 planted problems, with harmless noise around them |

Each job's `score()` function in `run.mjs` is the answer key. The checks are
plain string and number comparisons, so anyone can read why a run passed or failed.

`make-sales.mjs` and `make-reconcile.mjs` rebuild the two generated fixtures.
They are seeded, so the files never change between runs.

## Add a job

Send a pull request with a folder under `fixtures/`, a prompt, and a `score()`
that needs no human judgment. A job where a cheaper model fails is the most
useful kind.
