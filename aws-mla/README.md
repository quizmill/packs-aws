# aws-mla — a quizmill learning pack

Practice for the **AWS Certified Machine Learning Engineer – Associate
(MLA-C02)** exam (65 questions, pass 720/1000, scaled; the 130 minutes the
app uses is provisional, see [`NOTICE.md`](NOTICE.md)). This pack is a
**30-question sample** of the full 75-question bank: data preparation for
ML and AI, model and foundation model development, deployment and
orchestration, and operating, monitoring and securing ML and AI solutions,
across the Easy, Hard and Very hard tiers, with the 25 concept cards the
questions link to.

Live at <https://aws-mla.quizmill.dev>.

The sample and the full bank are **one pack with one id**, `aws-mla`. The
app's upgrade card (on Home, and in Settings → Packs) links to the full
bank, and a licence key entered under **Packs → Have a licence key?**
unlocks it **in place**: the 30 questions become the 75, under the same
pack and the same question ids, so every answer given in the sample
carries over.

> **Unofficial.** Not affiliated with or endorsed by AWS. This is community
> study material — every question is `reviewStatus: "draft"`; cross-check
> against the AWS docs and the official practice set. MLA-C02 is in beta
> until 14 January 2027, and the exam guide may change at general
> availability.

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
has 31: data formats and how training jobs read data, streaming ingestion,
embeddings and vector stores, Feature Store, automatic model tuning,
evaluation metrics, inference options, agents, Model Monitor, foundation
model inference cost, guardrails and more). Ids are the full bank's own
(`aws-mla-<tier>-d<domain>-<n>`), so every id in the sample exists in the
full bank.

## Categories & tiers

The categories are the exam guide's four content domains, with its weights
as category `weight`s, so the app's readiness estimate is weighted like the
real exam. The sample is drawn in proportion to them, and the full bank
follows the blueprint mix exactly:

| Domain | Weight | Sample (Easy / Hard / Very hard) | Full bank (Easy / Hard / Very hard) |
| --- | ---: | --- | --- |
| 1 · Data Preparation for ML and AI | 28% | 9 (4 / 3 / 2) | 21 (8 / 8 / 5) |
| 2 · ML Model and Foundation Model (FM) Development | 24% | 7 (3 / 3 / 1) | 18 (7 / 7 / 4) |
| 3 · Deployment and Orchestration of ML and AI Workflows | 24% | 7 (3 / 3 / 1) | 18 (7 / 7 / 4) |
| 4 · Operating, Monitoring, and Securing ML and AI Solutions | 24% | 7 (2 / 3 / 2) | 18 (7 / 7 / 4) |
| **Total** | | **30 (12 / 12 / 6)** | **75 (29 / 29 / 17)** |

### How the sample was chosen

- **Every domain and every tier**, in roughly the full bank's mix: 12
  Easy, 12 Hard, 6 Very hard.
- **All 12 of the guide's task statements** (1.1 – 4.3, tagged `task-N.N`)
  have at least two questions; in the full bank each has six or seven.
- **Both answer formats.** One of the 30 is "Select TWO" (3 of the 75 in
  the full bank).
- **Traditional ML and generative AI.** Like the MLA-C02 guide, each domain
  mixes classic ML engineering (SageMaker AI training, tuning, endpoints,
  Model Monitor) with foundation model work (RAG data preparation,
  customization, Amazon Bedrock, agents, FM cost and observability).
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
rubric. Result over all 75 questions: 0 fatal, 0 major, 0 keys not
confirmed, 0 solve disagreements, minor flaws on 3% (ceiling 10%), and lint
clean of errors.

## Known limitations

- **Draft.** No human review yet.
- **A first bank.** 75 questions is a little over one exam's length: enough
  to find weak domains, not to drill each task statement.
- **Written against the beta guide.** The domains, weights and task
  statements are those of the MLA-C02 exam guide as published during the
  beta, and the exam duration is provisional; both are re-checked at
  general availability.

## Use it

Open <https://aws-mla.quizmill.dev>, or add it to any quizmill app from
the pack library (it is listed in the quizmill pack registry as
`aws-mla`). From the command line:

```
npx quizmill run aws-mla        # from a checkout of quizmill/packs-aws
npx quizmill validate aws-mla   # schema + cross-reference checks
```

`.github/workflows/deploy.yml` builds the pack onto the quizmill engine
and publishes it to Cloudflare Pages (project `aws-mla`, custom domain
`aws-mla.quizmill.dev`) on every push to `main` and daily.
`.github/workflows/ci.yml` validates every PR.
