# aws-soa — a quizmill learning pack

Practice for the **AWS Certified CloudOps Engineer – Associate (SOA-C03)**
exam (65 questions, 130 min, pass 720/1000, scaled). This is the exam that
was called **SysOps Administrator – Associate** until SOA-C03 renamed it.
This pack is a **30-question sample** of the full 50-question bank:
monitoring and remediation, reliability and business continuity,
deployment and automation, security and compliance, and networking and
content delivery, across the Easy, Hard and Very hard tiers, with the
concept cards the questions link to.

Live at <https://aws-soa.quizmill.dev>.

The sample and the full bank are **one pack with one id**, `aws-soa`. The
app's upgrade card (on Home, and in Settings → Packs) links to the full
bank, and a licence key entered under **Packs → Have a licence key?**
unlocks it **in place**: the 30 questions become the 50, under the same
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

The questions follow the exam's form: an operations situation with its
constraints ("LEAST operational overhead", "LOWEST cost"), four options
with one best answer, or five options for "Select TWO". Many are
troubleshooting questions: a metric, a log record or a resource state is
given and the learner picks the change that fixes it.

The 30 here are copied **verbatim, by id**, from the full bank, with the
concept cards in `concepts.json` they link to by `conceptId`; the app shows
a question's card after a wrong answer. Ids are the full bank's own
(`aws-soa-<tier>-d<domain>-<n>`), so every id in the sample exists in the
full bank.

## Categories & tiers

The categories are the exam guide's five content domains, with its
weights, so the app's readiness estimate is weighted like the real exam.
The sample is drawn from every domain, roughly in proportion to those
weights, and from every tier; the full bank follows the blueprint mix:

| Domain | Weight | Full bank (Easy / Hard / Very hard) |
| --- | ---: | --- |
| 1 · Monitoring, Logging, Analysis, Remediation, and Performance Optimization | 22% | 11 (4 / 4 / 3) |
| 2 · Reliability and Business Continuity | 22% | 11 (4 / 4 / 3) |
| 3 · Deployment, Provisioning, and Automation | 22% | 11 (4 / 4 / 3) |
| 4 · Security and Compliance | 16% | 8 (3 / 3 / 2) |
| 5 · Networking and Content Delivery | 18% | 9 (4 / 3 / 2) |
| **Total** | | **50 (19 / 18 / 13)** |

Each question is tagged with the guide's task statement (`task-1.1` …
`task-5.3`); the full bank has at least three questions on each of the 13.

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
confirmed, 0 solve disagreements, 0 minor flaws (ceiling 10%), and lint
clean of errors.

## Known limitations

- **A first bank.** The full bank covers every task statement, but not
  every skill the guide lists under them (Trusted Advisor checks, data
  classification, hybrid connectivity, shared file storage and container
  image builds have no question yet), and none is on the services the
  guide added in 2026 (AWS DevOps Agent, Kiro, AWS Security Agent,
  Amazon S3 Files).
- **Short timed exam.** The app's timed exam deals from the Very hard
  tier, so it runs that tier's handful of questions at the real exam's
  pace instead of 65 questions in 130 minutes.
- **Draft.** No human review yet.

## Use it

Open <https://aws-soa.quizmill.dev>, or add it to any quizmill app from
the pack library (it is listed in the quizmill pack registry as
`aws-soa`). From the command line:

```
npx quizmill run ./aws-soa   # from a checkout of quizmill/packs-aws; http://localhost:3000
npx quizmill validate ./aws-soa   # schema + cross-reference checks
```

`.github/workflows/deploy.yml` builds the pack onto the quizmill engine and
publishes it to Cloudflare Pages (project `aws-soa`, custom domain
`aws-soa.quizmill.dev`) on every push to `main` and daily.
`.github/workflows/ci.yml` validates every PR.
