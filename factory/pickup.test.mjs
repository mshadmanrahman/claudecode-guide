// node --test factory/pickup.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { decide, fromIssue, fromPr, OWNER } from "./pickup.mjs";

const now = Date.parse("2026-12-24T12:00:00Z");
const changed = (d) => () => (d ? Date.parse(d) : null);
const issue = (number, label, body = "", login = OWNER) => ({ number, title: `t${number}`, body, author: { login }, labels: [{ name: label }] });
const growth = (n, change, login) => issue(n, "factory:growth", `Page: /docs/a\nChange: ${change}\n`, login);
const pr = (number, body, login = OWNER, state = "OPEN") => ({ number, body, state, author: { login } });

test("a stranger's issue is never picked, even with the label", () => {
  const r = decide([growth(1, "page-content", "stranger"), issue(2, "factory:sensor", "", "stranger")], [], changed(), now);
  assert.equal(r.next, null);
  assert.equal(r.ignored.length, 2);
});
test("an unlabeled owner issue is not touched", () => {
  assert.deepEqual(decide([issue(1, "bug")], [], changed(), now), { next: null, waiting: [], ignored: [] });
});
test("a title changed under 28 days ago is held, with the date", () => {
  const r = decide([growth(1, "search-title")], [], changed("2026-11-29T10:00:00Z"), now);
  assert.equal(r.next, null);
  assert.match(r.waiting[0].reason, /until 2026-12-27/);
});
test("a title changed over 28 days ago is picked", () => {
  assert.equal(decide([growth(1, "search-title")], [], changed("2026-11-01T00:00:00Z"), now).next.number, 1);
});
test("a page-content change ignores the title clock", () => {
  assert.equal(decide([growth(1, "page-content")], [], changed("2026-12-20T00:00:00Z"), now).next.change, "page-content");
});
test("a title git cannot date is flagged for the agent to check", () => {
  assert.equal(decide([growth(1, "search-title")], [], changed(), now).next.titleAge, "unknown");
});
test("a bug needs no page lines, but only from the owner", () => {
  assert.equal(decide([issue(1, "factory:bug")], [], changed(), now).next.type, "bug");
  assert.equal(decide([issue(1, "factory:bug", "", "app/github-actions")], [], changed(), now).next, null);
});
test("a missing field or an odd path fails closed", () => {
  assert.equal(decide([issue(1, "factory:growth", "Page: /docs/a")], [], changed(), now).waiting[0].kind, "malformed");
  assert.equal(decide([issue(1, "factory:growth", "Page: /../x\nChange: page-content")], [], changed(), now).waiting[0].kind, "malformed");
});
test("an issue with an owner PR is left alone, a stranger's PR does not block it", () => {
  assert.equal(decide([growth(1, "page-content")], [pr(9, "Fixes #1", OWNER, "CLOSED")], changed(), now).next, null);
  assert.equal(decide([growth(1, "page-content")], [pr(9, "Fixes #1", "stranger")], changed(), now).next.number, 1);
  assert.equal(decide([growth(1, "page-content")], [pr(9, "Fixes #12")], changed(), now).next.number, 1);
});
test("one issue per run, broken things first", () => {
  const r = decide([growth(1, "page-content"), issue(5, "factory:sensor", "", "app/github-actions")], [], changed(), now);
  assert.equal(r.next.number, 5);
  assert.equal(r.waiting[0].kind, "queued");
});
test("an issue handed back to Shadman is not picked again", () => {
  const i = growth(1, "page-content");
  i.labels.push({ name: "factory:needs-shadman" });
  assert.equal(decide([i], [], changed(), now).next, null);
});
test("REST issues and PRs map to what decide reads", () => {
  const rest = (number, user) => fromIssue({ number, title: "t", body: "", user, labels: [{ name: "factory:sensor" }], created_at: "2026-12-24T00:00:00Z" });
  const bot = rest(1, { login: "github-actions[bot]", type: "Bot" });
  assert.equal(decide([bot], [], changed(), now).next.number, 1);
  assert.equal(decide([rest(2, { login: "github-actions", type: "User" })], [], changed(), now).next, null);
  assert.equal(decide([rest(3, { login: "other[bot]", type: "Bot" })], [], changed(), now).next, null);
  const merged = fromPr({ number: 9, body: "Fixes #1", state: "closed", merged_at: "2026-12-24T00:00:00Z", user: { login: OWNER, type: "User" } });
  assert.match(decide([bot], [merged], changed(), now).waiting[0].reason, /PR #9 is merged/);
});
