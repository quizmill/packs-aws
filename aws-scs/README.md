# aws-scs — a quizmill learning pack

Practice for the **AWS Certified Security – Specialty (SCS-C03)** exam
(65 questions, 170 min, pass 750/1000, scaled). This pack is a
**30-question sample** of the full 75-question bank: detection, incident
response, infrastructure security, identity and access management, data
protection, and security foundations and governance, across the Easy, Hard
and Very hard tiers, with the 25 concept cards the questions link to.

Live at <https://aws-scs.quizmill.dev>.

The sample and the full bank are **one pack with one id**, `aws-scs`. The
app's upgrade card (on Home, and in Settings → Packs) links to the full
bank, and a licence key entered under **Packs → Have a licence key?**
unlocks it **in place**: the 30 questions become the 75, under the same
pack and the same question ids, so every answer given in the sample
carries over.

> **Unofficial.** Not affiliated with or endorsed by AWS. This is community
> study material — every question is `reviewStatus: "draft"`; cross-check
> against the AWS docs and the official practice set.

## Where the questions come from

Every question is **original** (`source: "original"`), written for the full
bank from the public AWS documentation and the official exam guide — no
community banks, official practice questions or dumps. Each one's
`sourceRef` is the AWS doc page it rests on, and its explanation ends with
a "Read more" link to it. Every distractor carries a one-line note saying
why it is wrong, shown under it once the answer is checked. See
[`NOTICE.md`](NOTICE.md).

The questions follow the exam's form: a situation with its constraints,
then four options with one best answer, or five options for "Select TWO".

The 30 here are copied **verbatim, by id**, from the full bank, with the 25
concept cards in `concepts.json` they link to by `conceptId` (the full bank
has 30: GuardDuty across an organization, CloudTrail, containing an
instance and keeping evidence, AWS WAF and Shield, cross-account access,
where key material lives, organization policies and more). The app shows a
question's card after a wrong answer. Ids are the full bank's own
(`aws-scs-<tier>-d<domain>-<n>`), so every id in the sample exists in the
full bank.

## Categories & tiers

The categories are the exam guide's six content domains, with its weights
as category `weight`s, so the app's readiness estimate is weighted like the
real exam. The sample is drawn in proportion to them, and the full bank
follows the blueprint mix to within one question per domain:

| Domain | Weight | Sample (Easy / Hard / Very hard) | Full bank (Easy / Hard / Very hard) |
| --- | ---: | --- | --- |
| 1 · Detection | 16% | 5 (2 / 2 / 1) | 12 (3 / 6 / 3) |
| 2 · Incident Response | 14% | 4 (2 / 1 / 1) | 10 (4 / 4 / 2) |
| 3 · Infrastructure Security | 18% | 6 (2 / 3 / 1) | 14 (4 / 7 / 3) |
| 4 · Identity and Access Management | 20% | 6 (2 / 3 / 1) | 15 (4 / 8 / 3) |
| 5 · Data Protection | 18% | 5 (2 / 2 / 1) | 14 (4 / 7 / 3) |
| 6 · Security Foundations and Governance | 14% | 4 (1 / 2 / 1) | 10 (3 / 5 / 2) |
| **Total** | | **30 (11 / 13 / 6)** | **75 (22 / 37 / 16)** |

### How the sample was chosen

- **Every domain and every tier**, in roughly the full bank's mix: 11
  Easy, 13 Hard, 6 Very hard.
- **All 16 of the guide's task statements** (1.1 – 6.3, tagged `task-N.N`)
  have at least one question; in the full bank each has at least two.
- **Both answer formats.** Three of the 30 are "Select TWO" (4 of the 75
  in the full bank). The exam guide also lists ordering and matching
  items; the bank has none.
- **25 concept cards** for the 30 questions: a few cards are shared by
  questions that test the same idea from different angles.

The sample is generated from the full bank: `pack.json`, `questions.json`,
`concepts.json` and `scenarios.json` here are written by CI and never edited
by hand (see `.derived.json`). A fix to one of these 30 is made in the full
bank and arrives here on merge; new questions go to the full bank only.
Report a problem with a question as an issue on this repo.

## Quality bar

The whole bank, these 30 included, passes the quizmill quality gate
(`quizmill/admin` evals, judged on `claude-fable-5-1`, rubric v1): every
question is solved blind and its key confirmed, the options are judged on
their own for giveaways, and each item is reviewed against the item-writing
rubric. Result over all 75 questions on 2026-11-29: 0 fatal, 0 major, 0
keys not confirmed, 0 solve disagreements, 0 minor flaws (ceiling 10%), and
lint clean of errors and warnings.

## Known limitations

- **Draft.** No human review yet.
- **A first bank.** 75 questions is a little over one exam's length: enough
  to find weak domains, not to drill each task statement.
- **Some answers can be guessed from the options.** Shown the options
  without the question, the gate's judge still picked the key far more
  often than chance: the key is often the purpose-built AWS feature among
  neighbouring services. Read the constraints in the question before the
  options.

## Use it

Open <https://aws-scs.quizmill.dev>, or add it to any quizmill app from
the pack library (it is listed in the quizmill pack registry as
`aws-scs`). From the command line:

```
npx quizmill run aws-scs        # from a checkout of quizmill/packs-aws
npx quizmill validate aws-scs   # schema + cross-reference checks
```

`.github/workflows/deploy.yml` builds the pack onto the quizmill engine
and publishes it to Cloudflare Pages (project `aws-scs`, custom domain
`aws-scs.quizmill.dev`) on every push to `main` and daily.
`.github/workflows/ci.yml` validates every PR.
