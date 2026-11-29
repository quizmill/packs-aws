# aws-saa — a quizmill learning pack

Practice for the **AWS Certified Solutions Architect – Associate (SAA-C03)**
exam (65 questions, 130 min, pass 720/1000, scaled). This pack holds
**260 original exam-style scenarios** across the four exam domains (65 in
each of Design Secure Architectures, Design Resilient Architectures,
Design High-Performing Architectures and Design Cost-Optimized
Architectures), spread over the
Easy, Hard and Very hard tiers.

Live at <https://aws-saa.quizmill.dev>.

> **Unofficial.** Not affiliated with or endorsed by AWS. This is community
> study material — every question is `draft`; cross-check against the AWS
> docs and the official practice set.

## Where the questions come from

Every question was **written for this pack** (`source: "original"`, tag
`scenario`, ids `aws-saa-<tier>-d<domain>-<n>`) from the public AWS
documentation and the official exam guide. None is imported or adapted from
a community bank, AWS's official practice questions, or any exam dump. Each
question's `sourceRef` is the AWS doc page it rests on, and its explanation
ends with the same link. See [`NOTICE.md`](NOTICE.md).

The questions follow the exam's form: a situation with its constraints
("LEAST operational overhead", "MOST cost-effective"), four full-sentence
options with one best answer, or five options for "Select TWO" (23 of the
260). Every wrong option is a real AWS feature misapplied or a near-miss that
fails one constraint, carries a one-sentence note saying why it fails, and
the question's explanation covers the key and the tempting distractors.

## Categories & tiers

Categories are the **official exam domains**, with the exam guide's weights
as category `weight`s, so the app's readiness estimate is weighted like the
real exam. Each question is also tagged with the guide's task statement
(`task-1.1` … `task-4.4`).

| Domain | Weight | Questions (Easy / Hard / Very hard) |
| --- | ---: | --- |
| Design Secure Architectures | 30% | 65 (25 / 25 / 15) |
| Design Resilient Architectures | 26% | 65 (25 / 25 / 15) |
| Design High-Performing Architectures | 24% | 65 (25 / 25 / 15) |
| Design Cost-Optimized Architectures | 20% | 65 (25 / 25 / 15) |

The manifest's `exam` block switches on the timed exam: it deals from the
Very hard tier at the real exam's pace (130 minutes for 65 questions,
pro-rated to the 60 Very hard questions available).

`concepts.json` holds short concept cards for the services Domain 1 keeps
returning to (IAM roles, SCPs, KMS, VPC endpoints, WAF and Shield, …).
Domain 1 questions link one by `conceptId`, and the app shows it after a
wrong answer. Domain 2 has its own cards (SQS, load balancing, Auto Scaling,
RDS and Aurora availability, DR strategies, Route 53 routing, …), linked the
same way. Domain 3 adds cards for S3, EBS and file storage performance,
instance choice, DynamoDB, database migrations, network topology, Kinesis
and the Glue/Athena/Lake Formation data lake, and reuses the Domain 2 cards
where they fit. Domain 4 adds cards for S3 storage classes, EC2 purchasing
options, cost management tools, data transfer and NAT gateway costs, EBS,
relational database and DynamoDB cost levers, and compute right-sizing, and
reuses earlier cards where they fit.

## Known limitations

- **Even mix.** All four domains are authored out to 65 questions each,
  covering all of their task statements. The bank is not yet weighted like
  the blueprint (30/26/24/20); the readiness estimate applies the weights.
- **Draft.** No human review yet. An automated blind solve (answering
  without the keys) agreed with all keys of the first 60 questions; two
  stems it flagged as loose were tightened. A second blind solve agreed
  with all 50 keys added to Domain 2, a third with all 50 added to
  Domain 3, and a fourth with all 50 added to Domain 4.

## Quality bar

What the bank has passed so far, over all 260 questions:

- **Validator**: `npx quizmill validate aws-saa` reports a valid pack
  (schema and cross-references).
- **Strict lint** (`quizmill/admin` evals, `lint --strict`): 0 errors.
  10 warnings remain for stems that use a lowercase "not" without marking
  it, plus 20 informational cues (14 stem echoes, 6 absolute terms).
- **Blind solve**: each authoring batch was answered without the keys and
  every key was confirmed (see Known limitations).

- **Judged quality gate** (`quizmill/admin` evals, `gate`): a judge model
  solved every question without the key, tried every question from its
  options alone, and reviewed every item against a rubric. Result over the
  whole bank: 0 fatal, 0 major, 0 keys unconfirmed, 0 solve disagreements,
  2 questions (1%) with a minor flaw (a distractor that the stem itself
  rules out), under the 10% limit. The first run flagged 51 questions;
  they were fixed in place with their ids unchanged.

The gate is an automated check by a model, not a human review: the bank
stays `draft` until a person has read it.

## Use it

Open <https://aws-saa.quizmill.dev> and install it from the browser like
any web app, or add it to any quizmill app from the pack library (it is
listed in the quizmill pack registry as `aws-saa`). From the command line:

```
npx quizmill run quizmill/packs-aws/aws-saa   # install + run, http://localhost:3000
```

Or from a checkout of this repo:

```
git clone https://github.com/quizmill/packs-aws && cd packs-aws
npx quizmill run aws-saa        # http://localhost:3000
npx quizmill validate aws-saa   # schema + cross-reference checks
```

The repo's `.github/workflows/deploy.yml` builds the pack onto the
quizmill engine (static app in `aws-saa-app/`, named after the manifest
id) and publishes it to Cloudflare Pages (project `aws-saa`, custom domain
`aws-saa.quizmill.dev`) when the pack changes on `main` and daily.
`.github/workflows/ci.yml` validates every PR.
