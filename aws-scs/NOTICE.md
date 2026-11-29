# Notices

## Original questions

This pack is a 30-question sample of the `aws-scs` bank; its questions and
concept cards are copied verbatim, by id, from that bank.

Every question in this pack has `source: "original"` (ids
`aws-scs-<tier>-d<domain>-<n>`). They were written for the bank and are
not derived from any community question bank, from AWS's official practice
questions or Official Pretest, or from any third-party practice exam or
"dump". Each one is grounded in the public AWS documentation page named in
its `sourceRef`; the AWS docs are cited, not reproduced.

The concept cards in `concepts.json` were written for the bank in the same
way, each ending with a link to the AWS page it summarizes.

## Exam blueprint

The manifest's `exam` block and category weights come from the official
exam guide and certification page, checked on 2026-11-29:

- **AWS Certified Security - Specialty (SCS-C03) exam guide**, version 1.0
  (published March 26, 2026 according to its revisions page,
  `scs03-revisions.html`)
  <https://docs.aws.amazon.com/aws-certification/latest/security-specialty-03/security-specialty-03.html>
  - "The exam includes 50 questions that affect your score." and "The exam
    includes 15 unscored questions that do not affect your score." —
    65 questions in total (`exam.questionCount: 65`).
  - "Your results for the exam are reported as a scaled score of
    100–1,000. The minimum passing score is 750." — `exam.passPct: 75`
    with `exam.scaled: true` (the raw-to-scaled mapping is not public, so
    the app's readiness estimate is a raw-accuracy target, not a scaled
    score).
  - Content domains, used as this pack's categories with their weights:
    Domain 1 Detection (16% of scored content), Domain 2 Incident Response
    (14%), Domain 3 Infrastructure Security (18%), Domain 4 Identity and
    Access Management (20%), Domain 5 Data Protection (18%), Domain 6
    Security Foundations and Governance (14%).
  - Each question's `task-N.N` tag is the guide's task statement it
    exercises (Task 1.1 "Design and implement monitoring and alerting
    solutions for an AWS account or organization" through Task 6.3
    "Evaluate the compliance of AWS resources"), read from the guide's
    domain pages (`security-specialty-03-domain1.html` …
    `security-specialty-03-domain6.html`).
  - The guide lists four response types (multiple choice, multiple
    response, ordering, matching). This pack has the first two.
- **AWS Certified Security - Specialty certification page**
  <https://aws.amazon.com/certification/certified-security-specialty/>
  - "Exam duration 170 minutes" (`exam.durationMinutes: 170`; the exam
    guide itself does not state a duration) and "Exam format 65 questions,
    either multiple choice or multiple response".

## Not included

No AWS-copyrighted material is included in this pack. AWS Skill Builder's
official practice questions, the Official Pretest, and any commercial
question banks are proprietary and are **not** redistributed here. Study
those directly on AWS Skill Builder — they are the authoritative source.

AWS and the AWS certification names are trademarks of Amazon.com, Inc. or
its affiliates. This pack is unofficial and not affiliated with or endorsed
by AWS.
