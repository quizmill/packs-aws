# Notices

## Original questions

This pack is a 30-question sample of the `aws-mla` bank; its questions and
concept cards are copied verbatim, by id, from that bank.

Every question in this pack has `source: "original"` (ids
`aws-mla-<tier>-d<domain>-<n>`). They were written for the bank and are
not derived from any community question bank, from AWS's official practice
questions or Official Pretest, from AWS Skill Builder, or from any
third-party practice exam or "dump". Each one is grounded in the public AWS
documentation page named in its `sourceRef`; the AWS docs are cited, not
reproduced.

The concept cards in `concepts.json` were written for the bank in the same
way, each ending with a link to an AWS page it summarizes.

## Exam blueprint

The manifest's `exam` block and category weights come from the official
exam guide and certification page, checked on 2026-11-29:

- **AWS Certified Machine Learning Engineer - Associate (MLA-C02) exam guide**
  <https://docs.aws.amazon.com/aws-certification/latest/machine-learning-engineer-associate-02/machine-learning-engineer-associate-02.html>
  - "The exam includes 50 questions that affect your score." and "The exam
    includes 15 unscored questions that do not affect your score." —
    65 questions in total (`exam.questionCount: 65`).
  - "Your results for the exam are reported as a scaled score of
    100–1,000." and "The minimum passing score is 720." — `exam.passPct: 72`
    with `exam.scaled: true` (the raw-to-scaled mapping is not public, so
    the app's readiness estimate is a raw-accuracy target, not a scaled
    score). The guide notes that the pass or fail designation does not
    apply to the beta version of the exam.
  - Content domains, used as this pack's categories with their weights:
    Domain 1 Data Preparation for ML and AI (28% of scored content),
    Domain 2 ML Model and Foundation Model (FM) Development (24%),
    Domain 3 Deployment and Orchestration of ML and AI Workflows (24%),
    Domain 4 Operating, Monitoring, and Securing ML and AI Solutions (24%).
  - Each question's `task-N.N` tag is the guide's task statement it
    exercises (Task 1.1 "Collect and store data" through Task 4.3 "Secure
    ML and AI workloads and model endpoints"), read from the guide's domain
    pages (`machine-learning-engineer-associate-02-domain1.html` …
    `-domain4.html`).
- **AWS Certified Machine Learning Engineer - Associate certification page**
  <https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/>
  - On 2026-11-29 the page lists MLA-C02 as "Updated - Beta": "Exam
    duration 170 minutes" and "Exam format 85 questions", and MLA-C01 as
    130 minutes and 65 questions. The exam guide does not state a duration.
  - `exam.durationMinutes: 130` is therefore **provisional**: it pairs the
    guide's 65 questions with the same two minutes per question as both
    the beta (85 in 170) and MLA-C01 (65 in 130). The guide and this page
    are re-read at general availability (announced for 14 January 2027),
    and the manifest and this file corrected if AWS publishes a different
    duration.

## Not included

No AWS-copyrighted material is included in this pack. AWS Skill Builder's
official practice questions, the Official Pretest, and any commercial
question banks are proprietary and are **not** redistributed here. Study
those directly on AWS Skill Builder — they are the authoritative source.

AWS and the AWS certification names are trademarks of Amazon.com, Inc. or
its affiliates. This pack is unofficial and not affiliated with or endorsed
by AWS.
