# Notices

## Original questions

Every question in this pack has `source: "original"` (ids
`aws-soa-<tier>-d<domain>-<n>`). The 30 questions here are a sample,
copied verbatim and by id from the pack's full bank. They were written for
this pack and are not derived from any community question bank, from AWS's official practice
questions or Official Pretest, or from any third-party practice exam or
"dump". Each one is grounded in the public AWS documentation page named in
its `sourceRef`; the AWS docs are cited, not reproduced. The concept cards
in `concepts.json` were written for this pack in the same way.

## Exam blueprint

The manifest's `exam` block and category weights come from the official
exam guide and certification page, checked on 2026-11-29:

- **AWS Certified CloudOps Engineer – Associate (SOA-C03) exam guide**,
  version 1.2 (published 29 October 2026)
  <https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html>
  - "The exam includes 50 questions that affect your score." and "The exam
    includes 15 unscored questions that do not affect your score." —
    65 questions in total (`exam.questionCount: 65`).
  - "Your results for the exam are reported as a scaled score of
    100–1,000. The minimum passing score is 720." — `exam.passPct: 72`
    with `exam.scaled: true` (the raw-to-scaled mapping is not public, so
    the app's readiness estimate is a raw-accuracy target, not a scaled
    score).
  - Content domains, used as this pack's categories with their weights:
    Domain 1 Monitoring, Logging, Analysis, Remediation, and Performance
    Optimization (22% of scored content), Domain 2 Reliability and Business
    Continuity (22%), Domain 3 Deployment, Provisioning, and Automation
    (22%), Domain 4 Security and Compliance (16%), Domain 5 Networking and
    Content Delivery (18%).
  - Each question's `task-N.N` tag is the guide's task statement it
    exercises (Task 1.1 "Implement metrics, alarms, and filters by using
    AWS monitoring and logging services" through Task 5.3 "Troubleshoot
    network connectivity issues"), read from the guide's five domain pages.
- **AWS Certified CloudOps Engineer – Associate certification page**
  <https://aws.amazon.com/certification/certified-cloudops-engineer-associate/>
  - "130 minutes" (`exam.durationMinutes: 130`; the exam guide itself does
    not state a duration) and "65 questions; either multiple choice or
    multiple response".
  - "AWS Certified CloudOps Engineer - Associate (formerly known as AWS
    Certified SysOps Administrator - Associate)" — the certification was
    renamed with SOA-C03; the exam guide's URL still says
    `sysops-administrator`.

## Not included

No AWS-copyrighted material is included in this pack. AWS Skill Builder's
official practice questions, the Official Pretest, and any commercial
question banks are proprietary and are **not** redistributed here. Study
those directly on AWS Skill Builder — they are the authoritative source.

AWS and the AWS certification names are trademarks of Amazon.com, Inc. or
its affiliates. This pack is unofficial and not affiliated with or endorsed
by AWS.
