# aws-soa — authoring rules

A quizmill content pack for the AWS Certified CloudOps Engineer – Associate
(SOA-C03) exam, the former SysOps Administrator – Associate. Public repo:
write commit messages, PR bodies and comments in terms of what a change
does for a learner or pack author. The root `CLAUDE.md` applies; this file
adds what is specific to this directory.

## Files

- `pack.json` — manifest (schema v2). `categories` are the five exam
  domains with the exam guide's weights; `exam` holds the guide's numbers.
  Both are cited in `NOTICE.md` — change one, update the other.
- `questions.json` — the bank. `scenarios.json` is `[]` until a shared stem
  is needed.
- `concepts.json` — concept cards, linked from questions by `conceptId`.
- `README.md` quotes counts from these files (questions per domain and
  tier, "Select TWO" items, concept cards, the timed exam's length). Update
  it in the same PR that changes them.

## Content rules

- **Every question is original**, written from the public AWS docs and the
  official exam guide. No imports from community banks, AWS official
  practice questions or pretests, or exam dumps — not even "adapted".
  Community posts may steer *coverage* (which topics, which traps), never
  the wording of an item.
- Every question has `source: "original"`, `reviewStatus: "draft"`, and a
  `sourceRef` to the AWS doc page it rests on. The explanation ends with
  `Read more: <url>` pointing at the same page. Check the URL returns 200,
  without a redirect, before committing, and read the page: the claim that
  decides the key must be on it.
- Ids are `aws-soa-<tier>-d<domain>-<n>` (`n` runs per domain across
  tiers); tags are `soa-c03`, `domain-<n>` and `task-<n.n>` (the guide's
  task statement). The tier lives in `level`, not in `tags`. Never reuse or
  renumber an id: learner progress is keyed on it.
- Exam style: an operations situation with its constraints ("LEAST
  operational overhead", "LOWEST cost"), then the question; four options
  (five for "Select TWO"), one best answer. Multi-answer stems say
  "(Select TWO.)" and use `correctKeys`. This exam is about operating
  workloads: prefer "what should the engineer change" and troubleshooting
  from metrics, logs and states over design questions.
- **Distractors must be plausible**: a real AWS feature misapplied, or a
  near-miss that meets every constraint but one. No joke options, no "all
  of the above", no distractor that announces its own defect, and no
  absolute words ("always", "never", "only") that give a distractor away.
  If a second option would also work, either remove it or add the
  constraint that rules it out to the stem.
- **No length cue**: the key is no longer than 1.25× the longest
  distractor, and the options of one question are parallel in form.
- Every distractor carries a one-sentence `explanation` (≤ 300 characters)
  saying why it fails; keyed options carry none. The question
  `explanation` gives the reasoning for the key and why the tempting
  distractors fail.
- A concept card is for an idea that several questions lean on. Its `body`
  ends with `Read more: <url>`, and `commonMistakes` are the confusions the
  distractors play on.
- The exam guide is revised often (version 1.2 is dated 29 October 2026)
  and names new services (AWS DevOps Agent, Kiro, AWS Security Agent,
  Amazon S3 Files). Read the current domain pages and the service's own
  docs before writing an item on a newly listed service, and don't rely on
  older SysOps study material: SOA-C03 has five domains, not six, and no
  exam labs.
- Keep the domain mix close to the blueprint weights (22/22/22/16/18) as
  the bank grows, and keep every task statement (1.1 – 5.3) covered.
- After adding questions, have them solved blind (answers only, without the
  keys or explanations) and fix every disagreement and every stem flagged
  as loose before the PR.

## Before a PR

- Validator green, on Node 22, from the repo root:
  `mise exec node@22 -- npx --yes quizmill@latest validate aws-soa`.
  Quote its output in the PR.
- **No screenshots, PNGs, build output or other generated files** in this
  repo. Describe how the engine renders a change in a sentence instead.
