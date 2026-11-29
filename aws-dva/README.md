# aws-dva — a quizmill learning pack

Practice for the **AWS Certified Developer – Associate (DVA-C03)** exam
(65 questions, 130 min, pass 720/1000, scaled). This pack holds
**113 original exam-style questions** across the four exam domains —
developing with AWS services, security, testing and deployment, and
troubleshooting and optimization — over the Easy, Hard and Very hard tiers,
with 34 concept cards the questions link to.

DVA-C03 replaces DVA-C02 from 1 December 2026. It adds AI-assisted
development (Kiro, Amazon Bedrock, Amazon Bedrock AgentCore) across the
domains and a new task on the security of AI services. This pack is written
against the DVA-C03 guide only.

> **Unofficial.** Not affiliated with or endorsed by AWS. This is community
> study material — every question is `reviewStatus: "draft"`; cross-check
> against the AWS docs and the official practice set.

## Where the questions come from

Every question is **original** (`source: "original"`), written for this
pack from the public AWS documentation and the official exam guide — no
community banks, official practice questions or dumps. Each one's
`sourceRef` is the doc page it rests on, and its explanation ends with a
"Read more" link to it. Every distractor carries a one-line note saying why
it is wrong, shown under it once the answer is checked. See
[`NOTICE.md`](NOTICE.md).

The questions follow the exam's form: a situation with its constraints,
four options with one best answer, or five options for "Select TWO" (6 of
the 113). Every wrong option is a real AWS feature that fits a neighbouring
case or misses one constraint.

## Categories & tiers

The categories are the exam guide's four content domains, with its weights
as category `weight`s, so the app's readiness estimate is weighted like the
real exam. The bank follows the same mix:

| Domain | Weight | Questions (Easy / Hard / Very hard) | Share of bank |
| --- | ---: | --- | ---: |
| 1 · Development with AWS Services | 30% | 34 (12 / 12 / 10) | 30% |
| 2 · Security | 26% | 29 (10 / 10 / 9) | 26% |
| 3 · Testing and Deployment | 22% | 25 (9 / 9 / 7) | 22% |
| 4 · Troubleshooting and Optimization | 22% | 25 (9 / 9 / 7) | 22% |
| **Total** | | **113 (40 / 40 / 33)** | |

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

`concepts.json` holds 34 short concept cards for the ideas several
questions lean on (decoupling with queues and events, Lambda event source
mappings, DynamoDB keys and indexes, Cognito, IAM policies, KMS envelope
encryption, Bedrock Guardrails, agent security, CodeDeploy strategies,
X-Ray, and more). Every question links one by `conceptId`, and the app
shows it after a wrong answer.

## Known limitations

- **Draft.** No human review yet. An independent blind solve (answering
  without the keys) agreed with the keys of all 113 questions; the five
  stems it flagged as loose were tightened.
- **A first bank.** One to three questions per skill is enough to find weak
  spots, not to drill them. More questions per task are the next step.
- **Fast-moving services.** Kiro and Amazon Bedrock AgentCore change
  quickly; the questions on them were written from the docs as they stood
  in late November 2026 and stick to stable concepts.

## Use it

```
npx quizmill run aws-dva        # from a checkout of quizmill/packs-aws
npx quizmill validate aws-dva   # schema + cross-reference checks
```

The repo's deploy workflow builds every pack directory onto the quizmill
engine and publishes it as its own app; see the root
[`README.md`](../README.md).
