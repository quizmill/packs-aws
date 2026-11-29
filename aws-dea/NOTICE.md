# Notices

## Original questions

This pack is a 30-question sample of the full `aws-dea` bank; its questions
and concept cards are copied verbatim, by id, from that bank.

Every question in this pack has `source: "original"` (ids
`aws-dea-<tier>-d<domain>-<n>`). They were written for the bank and are
not derived from any community question bank, from AWS's official practice
questions or Official Pretest, from AWS Skill Builder, or from any
third-party practice exam or "dump". Each one is grounded in the public AWS
documentation page named in its `sourceRef`; the AWS docs are cited, not
reproduced. The concept cards in `concepts.json` were written the same way.

## Exam blueprint

The manifest's `exam` block and category weights come from the official
exam guide and certification page, checked on 2026-11-29:

- **AWS Certified Data Engineer – Associate (DEA-C01) exam guide**
  <https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html>
  - "The exam includes 50 questions that affect your score." and "The exam
    includes 15 unscored questions that do not affect your score." —
    65 questions in total (`exam.questionCount: 65`).
  - "Your results for the exam are reported as a scaled score of
    100–1,000. The minimum passing score is 720." — `exam.passPct: 72`
    with `exam.scaled: true` (the raw-to-scaled mapping is not public, so
    the app's readiness estimate is a raw-accuracy target, not a scaled
    score).
  - Content domains, used as this pack's categories with their weights:
    Domain 1 Data Ingestion and Transformation (34% of scored content),
    Domain 2 Data Store Management (26%), Domain 3 Data Operations and
    Support (22%), Domain 4 Data Security and Governance (18%).
  - Each question's `task-N.N` tag is the guide's task statement it
    exercises (Task 1.1 "Perform data ingestion" through Task 4.5
    "Understand data privacy and governance"), as listed on the guide's
    four domain pages.
- **AWS Certified Data Engineer – Associate certification page**
  <https://aws.amazon.com/certification/certified-data-engineer-associate/>
  - "Exam duration: 130 minutes" (`exam.durationMinutes: 130`; the exam
    guide itself does not state a duration) and "65 questions; either
    multiple choice or multiple response".

## Not included

No AWS-copyrighted material is included in this pack. AWS Skill Builder's
official practice questions, the Official Pretest, and any commercial
question banks are proprietary and are **not** redistributed here. Study
those directly on AWS Skill Builder — they are the authoritative source.

AWS and the AWS certification names are trademarks of Amazon.com, Inc. or
its affiliates. This pack is unofficial and not affiliated with or endorsed
by AWS.
