# aws-dva — authoring rules

A quizmill content pack for the AWS Certified Developer – Associate
(DVA-C03) exam. Public repo: write commit messages, PR bodies and comments
in terms of what a change does for a learner or pack author. The root
`CLAUDE.md` applies; this file adds what is specific to this pack.

## Files

- `pack.json` — manifest (schema v2). `categories` are the four exam
  domains with the exam guide's weights; `exam` holds the guide's numbers.
  Both are cited in `NOTICE.md` — change one, update the other.
- `questions.json` — the bank, edited here. `scenarios.json` is `[]` until
  a shared stem is needed.
- `concepts.json` — concept cards, linked from questions by `conceptId`.
- `README.md` quotes counts from these files (questions per domain and
  tier, "Select TWO" items, concept cards). Update it in the same PR as a
  change to the bank.

## Content rules

- **Write against the DVA-C03 guide only.** DVA-C03 replaces DVA-C02 from
  1 December 2026 and adds AI-assisted development and a task on AI
  security (Task 2.3); older study material describes C02. The guide is
  revised often and names new services (Kiro, Amazon Bedrock AgentCore,
  Amazon Quick). Read the current domain pages and the service's own docs
  before writing an item on one of them: their features change quickly.
- **Every question is original**, written from the public AWS docs and the
  official exam guide. No imports from community banks, AWS official
  practice questions or pretests, or exam dumps — not even "adapted".
  Community posts may steer *coverage* (which topics, which traps), never
  the wording of an item.
- Every question has `source: "original"`, `reviewStatus: "draft"`, and a
  `sourceRef` to the AWS doc page it rests on (`docs.aws.amazon.com`, or
  `kiro.dev/docs` for Kiro). The explanation ends with `Read more: <url>`
  pointing at the same page. Check the URL returns 200, without a
  redirect to a guide's landing page, before committing.
- Ids are `aws-dva-<tier>-d<domain>-<n>` (`n` runs per domain across
  tiers; a new question takes the next free `n` in its domain); tags are
  `dva-c03`, `domain-<n>` and `task-<n.n>` (the guide's task statement).
  The tier lives in `level`, not in `tags`. Never reuse or renumber an id,
  and never change the tier of a published question, since the tier is
  part of its id: learner progress is keyed on it.
- Associate style: a situation with its constraints, then the question;
  four options (five for "Select TWO"), one best answer. Multi-answer stems
  say "(Select TWO.)" and use `correctKeys`. Negative stems capitalise
  NOT / EXCEPT; avoid a lowercase "not" in a scenario's constraints.
- **Distractors must be plausible**: a real AWS service or feature that
  fits a neighbouring use case, or a near-miss that meets every constraint
  but one. No joke options, no "all of the above", no distractor that
  announces its own defect, and no absolute words ("always", "never",
  "only") that give a distractor away.
- **No length cue**: the key is no longer than 1.25× the longest
  distractor, and across the bank the key is the longest option in about a
  quarter of the single-answer questions, as chance would have it. Spread
  the keys evenly over A–D.
- Every distractor carries a one-sentence `explanation` (≤ 300 characters)
  saying why it fails; keyed options carry none. The question
  `explanation` gives the reasoning for the key and why the tempting
  distractors fail.
- **Coverage.** Every task statement (1.1 – 4.3) and every numbered skill
  under it in the guide has at least one question. Keep it that way, and
  keep the domain mix close to the blueprint weights (30/26/22/22) as the
  bank grows.
- **Keep at least 33 Very hard questions.** The app offers the timed exam
  only when the top tier holds at least half of the real exam's 65
  questions.
- A concept card earns its place when several questions lean on the idea.
  Cards end with `Read more: <url>` and list the common mistakes.

## Before a PR

- Validator green, on Node 22, from the repo root:
  `mise exec node@22 -- npx --yes quizmill@latest validate aws-dva`.
  Quote its output in the PR.
- Solve new questions blind (without the keys) and compare with the keys;
  tighten any stem where a second option is defensible.
- **No screenshots, PNGs, build output or other generated files** in this
  repo. Describe how the engine renders a change in a sentence instead.
