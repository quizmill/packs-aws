# aws-dea — a quizmill learning pack

Practice for the **AWS Certified Data Engineer – Associate (DEA-C01)**
exam (65 questions, 130 min, pass 720/1000, scaled). This pack is a
**30-question sample** of the full 50-question bank: data ingestion and
transformation, data store management, data operations and support, and
data security and governance, across the Easy, Hard and Very hard tiers,
with the concept cards the questions link to.

Live at <https://aws-dea.quizmill.dev>.

The sample and the full bank are **one pack with one id**, `aws-dea`. The
app's upgrade card (on Home, and in Settings → Packs) links to the full
bank, and a licence key entered under **Packs → Have a licence key?**
unlocks it **in place**: the 30 questions become the full bank, under the
same pack and the same question ids, so every answer given in the sample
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

The 30 here are copied **verbatim, by id**, from the full bank, with the
concept cards in `concepts.json` they link to by `conceptId` (Kinesis
shards and partition keys, AWS Glue job tuning, orchestration, Redshift
table design, data catalogs, Lake Formation permissions, KMS across
accounts and more). Ids are the full bank's own
(`aws-dea-<tier>-d<domain>-<n>`), so every id in the sample exists in the
full bank.

The questions follow the exam's form: a situation with its constraints,
then four options with one best answer, or five options for "Select TWO".

## Categories & tiers

The categories are the exam guide's four content domains, with its
weights, so the app's readiness estimate is weighted like the real exam.
The sample is drawn from every domain, roughly in proportion to those
weights, and from every tier; the full bank follows the blueprint mix
exactly:

| Domain | Weight | Full bank (Easy / Hard / Very hard) |
| --- | --- | --- |
| 1 · Data Ingestion and Transformation | 34% | 17 (6 / 7 / 4) |
| 2 · Data Store Management | 26% | 13 (5 / 5 / 3) |
| 3 · Data Operations and Support | 22% | 11 (4 / 4 / 3) |
| 4 · Data Security and Governance | 18% | 9 (3 / 4 / 2) |
| **Total** | | **50 (18 / 20 / 12)** |

Each question is tagged with the guide's task statement it exercises
(`task-N.N`, 1.1 – 4.5); the full bank covers all 17.

The manifest's `exam` block switches on the app's timed exam with the
guide's numbers (65 questions in 130 minutes, pass mark 72%).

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
rubric. Result over all 50 questions: 0 fatal, 0 major, 0 keys not
confirmed, 0 solve disagreements, minor flaws on 6% (ceiling 10%), and lint
clean of errors.

## Use it

Open <https://aws-dea.quizmill.dev>, or add it to any quizmill app from
the pack library (it is listed in the quizmill pack registry as
`aws-dea`). From the command line:

```
npx quizmill run ./aws-dea        # from a checkout of quizmill/packs-aws, http://localhost:3000
npx quizmill validate ./aws-dea   # schema + cross-reference checks
```

`.github/workflows/deploy.yml` builds the pack onto the quizmill engine
(static app in `aws-dea-app/`, named after the manifest id) and publishes
it to Cloudflare Pages (project `aws-dea`, custom domain
`aws-dea.quizmill.dev`) on every push to `main` and daily.
`.github/workflows/ci.yml` validates every PR.
