---
title: Home
slug: /
---

# CareToSher

CareToSher is a care-tracking app for families. A care team shares one or more care receivers, logs
entries against trackers (blood pressure, medication, meals and so on), and sees what needs attention
and who is on duty. It runs on AWS, and the iOS app is the only client today.

This site is for whoever supports the app. It explains how each piece works and why it is built that
way. It describes the shape of the code and points into it; it does not document every function.

## Sections

- **[Product](./product/index.md)**: what the app should do, one page per area, with a diagram of
  every screen.
- **[Architecture](./architecture/index.md)**: the system as a whole, then one page per piece: the
  API, the iOS app, the infrastructure, the shared contract, the generator and the website.
- **[API](./api/index.md)**: the `/v1` API, and a reference for every endpoint and model, drawn from
  the contract.
- **[Support](./support/index.md)**: alarms, logs, common errors, and how to deploy and roll back.
- **[Decisions](./decisions/index.md)**: the architecture decision records.

## The product spec

The product spec is moving into the [Product](./product/index.md) section one area at a time
([ADR 0014](./decisions/0014-docs-site-replaces-prd.md)). Areas that have not moved yet are still in
[`docs/PRD.md`](https://github.com/care-giver-app/caregiver/blob/main/docs/PRD.md).

## Keeping it current

A pull request that changes behavior, an endpoint, a screen, the infrastructure or an alarm updates
the matching page here. Every page has an **Edit this page** link at the bottom.
