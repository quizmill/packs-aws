# aws-dea — a quizmill learning pack

Practice for the **AWS Certified Data Engineer – Associate (DEA-C01)**
exam (65 questions, 130 min, pass 720/1000, scaled). This pack holds
**50 original exam-style questions** across the four exam domains, in the
blueprint's mix, spread over the Easy, Hard and Very hard tiers, with
**25 concept cards**.

> **Unofficial.** Not affiliated with or endorsed by AWS. This is community
> study material — every question is `draft`; cross-check against the AWS
> docs and the official practice set.

## Where the questions come from

Every question was **written for this pack** (`source: "original"`, ids
`aws-dea-<tier>-d<domain>-<n>`) from the public AWS documentation and the
official exam guide. None is imported or adapted from a community bank,
AWS's official practice questions, Skill Builder or any exam dump. Each
question's `sourceRef` is the AWS doc page it rests on, and its explanation
ends with the same link. See [`NOTICE.md`](NOTICE.md).

The questions follow the exam's form: a situation with its constraints,
four options with one best answer, or five options for "Select TWO" (4 of
the 50). Every wrong option is a real AWS service or feature that fits a
neighbouring case or fails one constraint, carries a one-sentence note
saying why it fails, and the question's explanation covers the key and the
tempting distractors.

## Categories & tiers

Categories are the **official exam domains**, with the exam guide's weights
as category `weight`s, so the app's readiness estimate is weighted like the
real exam.

| Domain | Weight | Questions (Easy / Hard / Very hard) | Share of bank |
| --- | ---: | --- | ---: |
| 1 Data Ingestion and Transformation | 34% | 17 (6 / 7 / 4) | 34% |
| 2 Data Store Management | 26% | 13 (5 / 5 / 3) | 26% |
| 3 Data Operations and Support | 22% | 11 (4 / 4 / 3) | 22% |
| 4 Data Security and Governance | 18% | 9 (3 / 4 / 2) | 18% |

Each question is tagged with the guide's task statement, and all 17 task
statements are covered:

| Task statement | Questions |
| --- | ---: |
| 1.1 Perform data ingestion | 7 |
| 1.2 Transform and process data | 4 |
| 1.3 Orchestrate data pipelines | 3 |
| 1.4 Apply programming concepts | 3 |
| 2.1 Choose a data store | 4 |
| 2.2 Understand data cataloging systems | 3 |
| 2.3 Manage the lifecycle of data | 3 |
| 2.4 Design data models and schema evolution | 3 |
| 3.1 Automate data processing by using AWS services | 3 |
| 3.2 Analyze data by using AWS services | 3 |
| 3.3 Maintain and monitor data pipelines | 3 |
| 3.4 Ensure data quality | 2 |
| 4.1 Apply authentication mechanisms | 2 |
| 4.2 Apply authorization mechanisms | 2 |
| 4.3 Ensure data encryption and masking | 2 |
| 4.4 Prepare logs for audit | 1 |
| 4.5 Understand data privacy and governance | 2 |

The manifest's `exam` block switches on the app's timed exam with the
guide's numbers (65 questions in 130 minutes, pass mark 72%).

`concepts.json` holds a short card for each idea the questions lean on
(Kinesis shards and partition keys, AWS Glue job tuning, Lambda in
pipelines, orchestration, Redshift table design, data catalogs, Lake
Formation permissions, KMS across accounts, …). Every question links one by
`conceptId`, and the app shows it after a wrong answer.

## Known limitations

- **A first bank.** 50 questions cover every task statement at least once,
  but not every skill the guide lists under each task. Not yet asked, among
  others: AWS DMS change data capture, Amazon AppFlow, AWS Transfer Family,
  Amazon EMR, containers (Amazon ECS and EKS), Athena Spark notebooks,
  Amazon QuickSight, SageMaker Unified Studio domains and projects, and
  Redshift data sharing.
- **Draft.** No human review yet. An automated blind solve (answering
  without the keys) agreed with all 50 keys; the four stems or explanations
  it flagged as loose were tightened.

## Use it

```
npx quizmill run aws-dea        # from the repo root, http://localhost:3000
npx quizmill validate aws-dea   # schema + cross-reference checks
```
