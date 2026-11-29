# Notices

## Original questions

This pack is a 30-question sample of the `aws-dop` bank; its questions and
concept cards are copied verbatim, by id, from that bank.

Every question in this pack has `source: "original"` (ids
`aws-dop-<tier>-d<domain>-<n>`). They were written for the bank and are
not derived from any community question bank, from AWS's official practice
questions or Official Pretest, from AWS Skill Builder, or from any
third-party practice exam or "dump". Each one is grounded in the public AWS
documentation page named in its `sourceRef`; the AWS docs are cited, not
reproduced.

The concept cards in `concepts.json` were written for the bank in the same
way, each ending with a link to an AWS page on its subject.

## Exam blueprint

The manifest's `exam` block and category weights come from the official
exam guide and certification page, checked on 2026-11-29:

- **AWS Certified DevOps Engineer - Professional (DOP-C02) exam guide**
  <https://docs.aws.amazon.com/aws-certification/latest/devops-engineer-professional-02/devops-engineer-professional-02.html>
  - "The exam includes 65 questions that affect your score." and "The exam
    includes 10 unscored questions that do not affect your score." —
    75 questions in total (`exam.questionCount: 75`).
  - "Your results for the exam are reported as a scaled score of
    100–1,000." and "The minimum passing score is 750." — `exam.passPct: 75`
    with `exam.scaled: true` (the raw-to-scaled mapping is not public, so
    the app's readiness estimate is a raw-accuracy target, not a scaled
    score).
  - Content domains, used as this pack's categories with their weights:
    Domain 1 SDLC Automation (22% of scored content), Domain 2
    Configuration Management and IaC (17%), Domain 3 Resilient Cloud
    Solutions (15%), Domain 4 Monitoring and Logging (15%), Domain 5
    Incident and Event Response (14%), Domain 6 Security and Compliance
    (17%).
  - Each question's `task-N.N` tag is the guide's task statement it
    exercises (Task 1.1 "Implement CI/CD pipelines" through Task 6.3
    "Implement security monitoring and auditing solutions", 19 in all),
    read from the guide's domain pages
    (`devops-engineer-professional-02-domain1.html` …
    `devops-engineer-professional-02-domain6.html`).
  - The guide's two response types, multiple choice (one correct response
    and three incorrect) and multiple response (two or more correct out of
    five or more options), are this pack's four-option questions and its
    five-option "Select TWO" questions.
- **AWS Certified DevOps Engineer - Professional certification page**
  <https://aws.amazon.com/certification/certified-devops-engineer-professional/>
  - "Exam duration 180 minutes" (`exam.durationMinutes: 180`; the exam guide
    itself does not state a duration) and "Exam format 75 questions, either
    multiple choice or multiple response".

## Not included

No AWS-copyrighted material is included in this pack. AWS Skill Builder's
official practice questions, the Official Pretest, and any commercial
question banks are proprietary and are **not** redistributed here. Study
those directly on AWS Skill Builder — they are the authoritative source.

AWS and the AWS certification names are trademarks of Amazon.com, Inc. or
its affiliates. This pack is unofficial and not affiliated with or endorsed
by AWS.
