# aws-dea — authoring rules

A quizmill content pack for the AWS Certified Data Engineer – Associate
(DEA-C01) exam, edited here. Public repo: write commit messages, PR bodies
and comments in terms of what a change does for a learner or pack author.
The root `CLAUDE.md` applies; this file adds what is specific to this pack.

## Files

- `pack.json` — manifest (schema v2). `categories` are the four exam
  domains with the exam guide's weights; `exam` holds the guide's numbers.
  Both are cited in `NOTICE.md` — change one, update the other.
- `questions.json` — the bank. `scenarios.json` is `[]` until a shared stem
  is needed.
- `concepts.json` — concept cards, linked from questions by `conceptId`.

## Content rules

- **Every question is original**, written from the public AWS docs and the
  official exam guide. No imports from community banks, AWS official
  practice questions or pretests, Skill Builder items or exam dumps — not
  even "adapted". Community posts may steer *coverage* (which topics, which
  traps), never the wording of an item.
- Every question has `source: "original"`, `reviewStatus: "draft"`, and a
  `sourceRef` to the AWS doc page it rests on. The explanation ends with
  `Read more: <url>` pointing at the same page. Check the page exists
  before committing: `docs.aws.amazon.com` answers 200 with an empty page
  for a path that does not exist, so look at the content, not the status.
- Ids are `aws-dea-<tier>-d<domain>-<n>` (`n` runs per domain across
  tiers); tags are `dea-c01`, `domain-<n>` and `task-<n.n>` (the guide's
  task statement). The tier lives in `level`, not in `tags`. Never reuse or
  renumber an id: learner progress is keyed on it.
- Every question has a `conceptId`. Add a card to `concepts.json` when a
  new question leans on an idea no card covers; a card's body ends with a
  `Read more:` link too.
- Associate style: a situation with its constraints, then the question;
  four options (five for "Select TWO"), one best answer. Multi-answer stems
  say "(Select TWO.)" and use `correctKeys`. Negative stems capitalise NOT /
  EXCEPT.
- **Distractors must be plausible**: a real AWS service or feature that
  fits a neighbouring use case, or a near-miss that meets every constraint
  but one. No joke options, no "all of the above", no distractor that
  announces its own defect, and no absolute words ("always", "never",
  "only") that give a distractor away. When two options would both work,
  the stem states the constraint that separates them.
- **No length cue**: the key is no longer than 1.25× the longest distractor.
- Every distractor carries a one-sentence `explanation` (≤ 300 characters)
  saying why it fails; keyed options carry none. The question
  `explanation` gives the reasoning for the key and why the tempting
  distractors fail.
- Spread the keyed option over A–D across the bank.
- **The exam guide is revised often.** It now names Apache Iceberg, vector
  indexes (HNSW, IVF), LLMs in data processing, Amazon SageMaker Catalog and
  SageMaker Unified Studio. Re-read the domain pages before writing, and
  check a service's doc page for status notes: AWS CloudTrail Lake (skill
  4.4.3) closed to new customers on 2026-05-31, so don't make it the answer
  to "what should the team set up".
- Keep the domain mix close to the blueprint weights (34/26/22/18) as the
  bank grows, and keep every task statement (1.1 … 4.5) covered.

## Before a PR

- Validator green, on Node 22, from the repo root:
  `mise exec node@22 -- npx --yes quizmill@latest validate aws-dea`.
  Quote its output in the PR.
- **No screenshots, PNGs, build output or other generated files** in this
  repo. Describe how the engine renders a change in a sentence instead.
