# Office jobs on four models

Runs the same office jobs on Haiku, Sonnet, Opus and Fable through
Claude Code, and records time, tokens, list-price cost and an automatic score.
There are two sets: seven everyday jobs, and ten harder ones.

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

## The harder set

`--set hard` runs ten harder jobs from `hard-jobs.mjs`. The results are in
`public/data/claude-models-hard-jobs.json` (with tools) and
`public/data/claude-models-hard-jobs-read-only.json` (reading only), and are
written up at `/docs/tests/models-hard-jobs`.

```bash
node scripts/model-jobs/run.mjs --set hard --out public/data/claude-models-hard-jobs.json
node scripts/model-jobs/run.mjs --set hard --tools read \
  --jobs budget-rollup,dedupe,warehouse-log,expense-claims \
  --out public/data/claude-models-hard-jobs-read-only.json
```

| Job | Files | Checks |
|---|---|---|
| `thread-state` | a 37-email thread, 16 questions | 16 final terms after every change |
| `report-audit` | 4 tables, 40 statements | each statement flagged or left alone, 10 are wrong |
| `schedule` | a rambling brief | 23 rules, checked by `schedule-rules.mjs`; one schedule fits |
| `budget-rollup` | 4 cost files, rates, budget, notes | 4 actuals, 4 over or under, 1 variance |
| `dedupe` | 283 customer rows, matching rules | count, 5 kinds of duplicate, 5 kinds of look-alike, no extra groups |
| `deadlines` | calendar rules, 15 cases | 15 dates and times across two time zones |
| `incident-notice` | an internal incident report | length, 10 facts kept, 6 kinds of internal detail left out |
| `warehouse-log` | opening stock and 916 log lines | 24 closing stock figures |
| `expense-claims` | a policy and 400 free-text claims | 400 amounts |
| `budget-one-line` | the budget files, a one-line prompt | 4 departments over or under |

- `--tools read` starts Claude with only the file reader (`--tools Read`), so it
  cannot run code. The default lets it read files and run shell commands.
- Every run's tool calls are saved in the output (`toolCalls`, first 400
  characters of each), so you can see whether a model reasoned or wrote a script.
- A run that never reaches the model, for example because a usage limit was
  hit, is saved as an error and not as a wrong answer.
- Models write scripts to the system temp folder, which parallel runs share.
  Use `--concurrency 1` if you want to rule out any overlap.
- The measured set (120 runs with tools, 48 reading only) cost about 31 US
  dollars at list prices.
- `make-report.mjs`, `make-budget.mjs`, `make-customers.mjs`, `make-warehouse.mjs`
  and `make-claims.mjs` rebuild the generated fixtures. They are seeded or fixed,
  so the files never change between runs.

## Add a job

Send a pull request with a folder under `fixtures/`, a prompt, and a `score()`
that needs no human judgment. A job where a cheaper model fails is the most
useful kind.
