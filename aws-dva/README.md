# aws-dva — a quizmill learning pack

Practice for the **AWS Certified Developer – Associate (DVA-C03)** exam
(65 questions, 130 min, pass 720/1000, scaled). This pack is a
**30-question sample** of the full 113-question bank: developing with AWS
services, security, testing and deployment, and troubleshooting and
optimization, across the Easy, Hard and Very hard tiers, with the 30
concept cards the questions link to.

Live at <https://aws-dva.quizmill.dev>.

The sample and the full bank are **one pack with one id**, `aws-dva`. The
app's upgrade card (on Home, and in Settings → Packs) links to the full
bank, and a licence key entered under **Packs → Have a licence key?**
unlocks it **in place**: the 30 questions become the 113, under the same
pack and the same question ids, so every answer given in the sample
carries over.

DVA-C03 replaces DVA-C02 from 1 December 2026. It adds AI-assisted
development (Kiro, Amazon Bedrock, Amazon Bedrock AgentCore) across the
domains and a new task on the security of AI services. The questions are
written against the DVA-C03 guide only.

> **Unofficial.** Not affiliated with or endorsed by AWS. This is community
> study material — every question is `reviewStatus: "draft"`; cross-check
> against the AWS docs and the official practice set.

## Where the questions come from

Every question is **original** (`source: "original"`), written for the full
bank from the public AWS documentation and the official exam guide — no
community banks, official practice questions or dumps. Each one's
`sourceRef` is the doc page it rests on, and its explanation ends with a
"Read more" link to it. Every distractor carries a one-line note saying why
it is wrong, shown under it once the answer is checked. See
[`NOTICE.md`](NOTICE.md).

The questions follow the exam's form: a situation with its constraints,
four options with one best answer, or five options for "Select TWO". Every
wrong option is a real AWS feature that fits a neighbouring case or misses
one constraint.

The 30 here are copied **verbatim, by id**, from the full bank, with the 30
concept cards in `concepts.json` they link to by `conceptId` (the full bank
has 34: decoupling with queues and events, Lambda event source mappings,
DynamoDB keys and indexes, Cognito, IAM policies, KMS envelope encryption,
Bedrock Guardrails, agent security, CodeDeploy strategies, X-Ray and
more). The app shows a question's card after a wrong answer. Ids are the
full bank's own (`aws-dva-<tier>-d<domain>-<n>`), so every id in the sample
exists in the full bank.

## Categories & tiers

The categories are the exam guide's four content domains, with its weights
as category `weight`s, so the app's readiness estimate is weighted like the
real exam. The sample is drawn across every domain, roughly in those
weights, and across every tier; the full bank follows the blueprint mix:

| Domain | Weight | Sample (Easy / Hard / Very hard) | Full bank (Easy / Hard / Very hard) |
| --- | ---: | --- | --- |
| 1 · Development with AWS Services | 30% | 9 (4 / 3 / 2) | 34 (12 / 12 / 10) |
| 2 · Security | 26% | 8 (3 / 3 / 2) | 29 (10 / 10 / 9) |
| 3 · Testing and Deployment | 22% | 7 (3 / 2 / 2) | 25 (9 / 9 / 7) |
| 4 · Troubleshooting and Optimization | 22% | 6 (1 / 3 / 2) | 25 (9 / 9 / 7) |
| **Total** | | **30 (11 / 11 / 8)** | **113 (40 / 40 / 33)** |

### How the sample was chosen

- **Every domain and every tier**, in roughly the full bank's mix: 11
  Easy, 11 Hard, 8 Very hard.
- **All 12 of the guide's task statements** (1.1 – 4.3, tagged `task-N.N`)
  have at least one question.
- **Both answer formats.** Three of the 30 are "Select TWO".
- **One concept per question**: the 30 questions link to 30 different
  concept cards.

In the full bank:

- **Every task statement** in the guide (1.1 – 4.3, tagged `task-N.N`) has
  at least six questions, and each of the 72 numbered skills under them
  has at least one.
- **The AI content of DVA-C03 is covered**: AI-assisted development with
  Kiro, calling Amazon Bedrock from an application, the five skills of
  Task 2.3 (access to AI services, private connectivity, guardrails, agent
  security, sensitive data in logs), and AI tools for testing, CI/CD,
  troubleshooting and optimization.
- **The timed exam** deals from the Very hard tier at the real exam's pace:
  33 questions in 66 minutes.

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
rubric. Result over all 113 questions: 0 fatal, 0 major, 0 keys not
confirmed, 0 solve disagreements, minor flaws on 4% (ceiling 10%), and lint
clean of errors.

## Known limitations

- **Draft.** No human review yet.
- **A first bank.** One to three questions per skill is enough to find weak
  spots, not to drill them.
- **Fast-moving services.** Kiro and Amazon Bedrock AgentCore change
  quickly; the questions on them were written from the docs as they stood
  in late November 2026 and stick to stable concepts.

## Use it

Open <https://aws-dva.quizmill.dev>, or add it to any quizmill app from
the pack library (it is listed in the quizmill pack registry as
`aws-dva`). From the command line:

```
npx quizmill run aws-dva        # from a checkout of quizmill/packs-aws
npx quizmill validate aws-dva   # schema + cross-reference checks
```

`.github/workflows/deploy.yml` builds the pack onto the quizmill engine
and publishes it to Cloudflare Pages (project `aws-dva`, custom domain
`aws-dva.quizmill.dev`) on every push to `main` and daily.
`.github/workflows/ci.yml` validates every PR.
