---
title: Overview
sidebar_position: 0
---

# Architecture

CareToSher is an iOS app backed by a small serverless API on AWS. Everything (the app, the API,
the infrastructure and these docs) lives in one repository
([ADR 0002](../decisions/0002-single-monorepo.md)).

```mermaid
flowchart LR
    subgraph Phone
        App[iOS app<br/>SwiftUI]
    end
    subgraph AWS["AWS (us-east-2)"]
        Cognito[Cognito<br/>user pool]
        GW[API Gateway<br/>HTTP API]
        API[API Lambda<br/>Go]
        Gen[Generator Lambda<br/>Go, daily]
        DB[(DynamoDB<br/>13 tables per stage)]
        AC[AppConfig<br/>feature flags]
        SNS[SNS<br/>feedback, alarms]
        CW[CloudWatch<br/>logs, alarms]
    end
    subgraph East1["AWS (us-east-1)"]
        Web[S3 + CloudFront<br/>caretosher.com]
    end
    App -- sign in --> Cognito
    App -- HTTPS + ID token --> GW
    GW -- checks token --> Cognito
    GW --> API
    API --> DB
    API --> AC
    API --> SNS
    Gen --> DB
    API -. logs .-> CW
    Gen -. logs .-> CW
    CW -- alarm --> SNS
```

- The **iOS app** is the only client. It signs in with Cognito and calls the API with the
  caregiver's ID token.
- **API Gateway** checks the token, then passes every request to one **API Lambda** written in Go.
- The **generator Lambda** runs once a day and writes the upcoming scheduled entries and on-duty
  stretches, so the API only has to read them.
- **DynamoDB** holds everything, one table per kind of record.
- **AppConfig** serves feature flags. **SNS** carries feedback emails and alarm emails.
  **CloudWatch** holds the logs and the alarms.
- **caretosher.com** is a static site (privacy, terms, support) on S3 and CloudFront.

There are two copies of everything in AWS: **dev** (each push to an open pull request deploys to it)
and **prod** (each merge to `main` deploys to it). See [Infrastructure](./infra.md).

## The repository

| Folder                                                                                                                                                                                                                                                                                 | What it is                                                                             | Page                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------- |
| [`api/`](https://github.com/care-giver-app/caregiver-v2/tree/main/api)                                                                                                                                                                                                                 | The Go HTTP API and its acceptance scenarios                                           | [API](./api.md)                       |
| [`ios/`](https://github.com/care-giver-app/caregiver-v2/tree/main/ios)                                                                                                                                                                                                                 | The SwiftUI app                                                                        | [iOS app](./ios.md)                   |
| [`services/generator/`](https://github.com/care-giver-app/caregiver-v2/tree/main/services/generator)                                                                                                                                                                                   | The daily generator Lambda                                                             | [Generator](./generator.md)           |
| [`shared/openapi/`](https://github.com/care-giver-app/caregiver-v2/tree/main/shared/openapi)                                                                                                                                                                                           | The API contract, the source of truth for the API's shape                              | [Contract and codegen](./contract.md) |
| [`shared/types-go/`](https://github.com/care-giver-app/caregiver-v2/tree/main/shared/types-go), [`types-ts/`](https://github.com/care-giver-app/caregiver-v2/tree/main/shared/types-ts), [`types-swift/`](https://github.com/care-giver-app/caregiver-v2/tree/main/shared/types-swift) | Clients generated from the contract                                                    | [Contract and codegen](./contract.md) |
| [`shared/go-common/`](https://github.com/care-giver-app/caregiver-v2/tree/main/shared/go-common)                                                                                                                                                                                       | Go code the API and generator share: entities, DynamoDB stores, config, logging, flags | [API](./api.md#6-stores-and-dynamodb) |
| [`infra/`](https://github.com/care-giver-app/caregiver-v2/tree/main/infra)                                                                                                                                                                                                             | AWS CDK in TypeScript: every AWS resource                                              | [Infrastructure](./infra.md)          |
| [`web/site/`](https://github.com/care-giver-app/caregiver-v2/tree/main/web/site)                                                                                                                                                                                                       | The static caretosher.com pages                                                        | [Website](./web.md)                   |
| [`docs/`](https://github.com/care-giver-app/caregiver-v2/tree/main/docs)                                                                                                                                                                                                               | This site, and the product spec (`PRD.md`) until it moves here                         |                                       |
| [`scripts/`](https://github.com/care-giver-app/caregiver-v2/tree/main/scripts)                                                                                                                                                                                                         | Checks for the screen catalog and these docs                                           |                                       |
