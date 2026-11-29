# aws-soa — a quizmill learning pack

Practice for the **AWS Certified CloudOps Engineer – Associate (SOA-C03)**
exam (65 questions, 130 min, pass 720/1000, scaled). This is the exam that
was called **SysOps Administrator – Associate** until SOA-C03 renamed it.
The pack holds **50 original exam-style questions** across the five exam
domains, in the blueprint's mix, spread over the Easy, Hard and Very hard
tiers, with 17 concept cards.

> **Unofficial.** Not affiliated with or endorsed by AWS. This is community
> study material — every question is `reviewStatus: "draft"`; cross-check
> against the AWS docs and the official practice set.

## Where the questions come from

Every question was **written for this pack** (`source: "original"`, ids
`aws-soa-<tier>-d<domain>-<n>`) from the public AWS documentation and the
official exam guide. None is imported or adapted from a community bank,
AWS's official practice questions, or any exam dump. Each question's
`sourceRef` is the AWS doc page it rests on, and its explanation ends with
the same link. See [`NOTICE.md`](NOTICE.md).

The questions follow the exam's form: an operations situation with its
constraints ("LEAST operational overhead", "LOWEST cost"), four options
with one best answer, or five options for "Select TWO" (3 of the 50). Many
are troubleshooting questions: a metric, a log record or a resource state
is given and the learner picks the change that fixes it. Every wrong option
is a real AWS feature misapplied or a near-miss that fails one constraint,
and carries a one-sentence note saying why it fails, shown once the answer
is checked.

## Categories & tiers

Categories are the **official exam domains**, with the exam guide's weights
as category `weight`s, so the app's readiness estimate is weighted like the
real exam. The bank follows the same mix:

| Domain | Weight | Questions (Easy / Hard / Very hard) |
| --- | ---: | --- |
| 1 · Monitoring, Logging, Analysis, Remediation, and Performance Optimization | 22% | 11 (4 / 4 / 3) |
| 2 · Reliability and Business Continuity | 22% | 11 (4 / 4 / 3) |
| 3 · Deployment, Provisioning, and Automation | 22% | 11 (4 / 4 / 3) |
| 4 · Security and Compliance | 16% | 8 (3 / 3 / 2) |
| 5 · Networking and Content Delivery | 18% | 9 (4 / 3 / 2) |
| **Total** | | **50 (19 / 18 / 13)** |

Each question is tagged with the guide's task statement (`task-1.1` …
`task-5.3`), and **all 13 task statements have at least three questions**.

`concepts.json` holds 17 short concept cards for the ideas the questions
keep returning to: the CloudWatch agent and metric filters, alarm actions
and composite alarms, EventBridge targets, the Systems Manager tools, EBS
volume types, Auto Scaling policies and timers, Route 53 routing and
health, RDS availability and recovery, AWS Backup and S3 Versioning, DR
strategies, CloudFormation stack operations, SCPs, KMS, NAT gateways and
VPC endpoints, Route 53 Resolver, security groups against network ACLs,
and CloudFront cache keys. 33 of the 50 questions link one by `conceptId`,
and the app shows it after a wrong answer.

## Known limitations

- **A first bank.** 50 questions cover every task statement, but not every
  skill the guide lists under them (Trusted Advisor checks, data
  classification, hybrid connectivity, shared file storage and container
  image builds have no question yet), and none is on the services the
  guide added in 2026 (AWS DevOps Agent, Kiro, AWS Security Agent,
  Amazon S3 Files).
- **Short timed exam.** The app's timed exam deals from the Very hard
  tier, which has 13 questions, so it runs 13 questions at the real exam's
  pace (26 minutes) instead of 65 in 130.
- **Draft.** No human review yet. An automated blind solve (answering
  without the keys) agreed with all 50 keys; the six stems and options it
  flagged as loose were tightened. Every `sourceRef` returned 200 on
  2026-11-29.

## Use it

```
npx quizmill run aws-soa        # from a checkout of quizmill/packs-aws; http://localhost:3000
npx quizmill validate aws-soa   # schema + cross-reference checks
```

Issues and pull requests are welcome; [`CLAUDE.md`](CLAUDE.md) has the
authoring rules.
