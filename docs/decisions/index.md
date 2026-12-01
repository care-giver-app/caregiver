---
title: Decisions
sidebar_position: 0
---

# Decisions

Architecture decision records (ADRs): why the app is built the way it is. Each one is a dated record
of a decision, written when it was made. A record whose decision has played out is marked
**Completed** rather than deleted.

To record a new decision, copy
[`_template.md`](https://github.com/care-giver-app/caregiver-v2/blob/main/docs/decisions/_template.md)
to the next number.

| ADR                                                       | Decision                                                                         | Status    |
| --------------------------------------------------------- | -------------------------------------------------------------------------------- | --------- |
| [0001](./0001-parallel-v2-over-evolve-in-place.md)        | Build v2 beside the original app rather than change it in place                  | Completed |
| [0002](./0002-single-monorepo.md)                         | One repository for the API, iOS app, web, infra and shared contract              | Accepted  |
| [0003](./0003-openapi-3-contract-source.md)               | `shared/openapi/openapi.yaml` is the API contract; clients are generated from it | Accepted  |
| [0004](./0004-dev-prod-environments-pr-merge-triggers.md) | A PR deploys to dev; a merge to `main` deploys to prod                           | Accepted  |
| [0005](./0005-appconfig-feature-flags.md)                 | Feature flags live in AWS AppConfig                                              | Accepted  |
| [0006](./0006-testing-trophy.md)                          | Most confidence comes from integration tests against real DynamoDB               | Accepted  |
| [0007](./0007-cloudwatch-xray-observability.md)           | CloudWatch and X-Ray for monitoring, with hard cost limits                       | Accepted  |
| [0008](./0008-aws-cdk-typescript.md)                      | Infrastructure is AWS CDK in TypeScript                                          | Accepted  |
| [0009](./0009-language-and-framework-choices.md)          | Go for the API, SwiftUI for iOS, Next.js for a future web client                 | Accepted  |
| [0010](./0010-aws-native-web-hosting.md)                  | The web is hosted on S3 and CloudFront                                           | Accepted  |
| [0011](./0011-v1-v2-coexistence-in-shared-aws-account.md) | v1 and v2 share one AWS account; v2 names are prefixed                           | Completed |
| [0012](./0012-target-data-model.md)                       | The target data model: teams, receivers, trackers, schedules, entries            | Accepted  |
| [0013](./0013-new-api-beside-old-until-cutover.md)        | Build the new API under `/v1` beside the old one until cutover                   | Completed |
| [0014](./0014-docs-site-replaces-prd.md)                  | This docs site replaces the PRD                                                  | Accepted  |
