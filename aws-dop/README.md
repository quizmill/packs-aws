# aws-dop — a quizmill learning pack

Practice for the **AWS Certified DevOps Engineer – Professional (DOP-C02)**
exam (75 questions, 180 min, pass 750/1000, scaled). This pack is a
**30-question sample** of the full 75-question bank: CI/CD pipelines and
deployment strategies, configuration management and infrastructure as code,
resilient architectures, monitoring and logging, incident and event
response, and security and compliance automation, across the Easy, Hard and
Very hard tiers, with the 20 concept cards the questions link to.

Live at <https://aws-dop.quizmill.dev>.

The sample and the full bank are **one pack with one id**, `aws-dop`. The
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

The questions follow the exam's professional-level form: a scenario with
several constraints, then one question, with four options and one best
answer, or five options for "Select TWO". Each wrong option is a real AWS
design that misses one of the constraints.

The 30 here are copied **verbatim, by id**, from the full bank, with the 20
concept cards in `concepts.json` they link to by `conceptId` (the full bank
has 22: CodePipeline and CodeBuild, deployment strategies, changing
CloudFormation stacks safely, StackSets and Control Tower, service control
policies, Systems Manager for fleets, scaling, disaster recovery,
CloudWatch logs and alarms, event-driven automation, identity at scale,
the detection services and more). Ids are the full bank's own
(`aws-dop-<tier>-d<domain>-<n>`), so every id in the sample exists in the
full bank.

## Categories & tiers

The categories are the exam guide's six content domains, with its weights
as category `weight`s, so the app's readiness estimate is weighted like the
real exam. The sample is drawn in proportion to them, and the full bank
follows the blueprint mix to within a question:

| Domain | Weight | Sample (Easy / Hard / Very hard) | Full bank (Easy / Hard / Very hard) |
| --- | ---: | --- | --- |
| 1 · SDLC Automation | 22% | 7 (3 / 3 / 1) | 17 (5 / 8 / 4) |
| 2 · Configuration Management and IaC | 17% | 5 (2 / 2 / 1) | 13 (4 / 6 / 3) |
| 3 · Resilient Cloud Solutions | 15% | 5 (2 / 2 / 1) | 11 (3 / 5 / 3) |
| 4 · Monitoring and Logging | 15% | 4 (1 / 2 / 1) | 11 (3 / 6 / 2) |
| 5 · Incident and Event Response | 14% | 4 (1 / 2 / 1) | 10 (3 / 5 / 2) |
| 6 · Security and Compliance | 17% | 5 (2 / 2 / 1) | 13 (4 / 6 / 3) |
| **Total** | | **30 (11 / 13 / 6)** | **75 (22 / 36 / 17)** |

### How the sample was chosen

- **Every domain and every tier**: 11 Easy, 13 Hard, 6 Very hard. The
  sample leans a little easier than the full bank, where Hard is close to
  half (22 / 36 / 17).
- **All 19 of the guide's task statements** (1.1 – 6.3, tagged `task-N.N`)
  have at least one question; in the full bank each has at least three.
- **Both answer formats.** Two of the 30 are "Select TWO" (4 of the 75 in
  the full bank).
- **20 concept cards** for the 30 questions: some cards are shared by
  questions that test the same idea from different angles. The two cards
  only in the full bank are on governed self-service (Service Catalog and
  AppConfig) and on finding a cause from traces and log analysis.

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
confirmed, 0 solve disagreements, 0 minor flaws (ceiling 10%), and lint
clean of errors.

## Known limitations

- **Draft.** No human review yet.
- **A first bank.** 75 questions is one exam's length: enough to find weak
  domains, not to drill each task statement.
- **An expert can often spot the answer from the options.** Shown the
  options without the scenario, the judge still picked the key on 99% of
  the 75 questions: the managed, native AWS feature stands out from the
  hand-built alternatives. The scenario decides the answer for a learner
  who does not yet know the services, so read the note under each wrong
  option, which names the constraint it misses.

## Use it

Open <https://aws-dop.quizmill.dev>, or add it to any quizmill app from
the pack library (it is listed in the quizmill pack registry as
`aws-dop`). From the command line:

```
npx quizmill run aws-dop        # from a checkout of quizmill/packs-aws
npx quizmill validate aws-dop   # schema + cross-reference checks
```

`.github/workflows/deploy.yml` builds the pack onto the quizmill engine
and publishes it to Cloudflare Pages (project `aws-dop`, custom domain
`aws-dop.quizmill.dev`) on every push to `main` and daily.
`.github/workflows/ci.yml` validates every PR.
