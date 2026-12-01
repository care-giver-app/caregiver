---
title: Overview
sidebar_position: 0
---

# Prod support

What to do when something is wrong in production, and how changes get there.

| Page                                            | Use it when                                                                               |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------- |
| [Alarms](./alarms.md)                           | An alarm email arrived. What it means and what to check first.                            |
| [Logs](./logs.md)                               | You need to see what the API or the generator did. Where logs are, and queries that work. |
| [Common errors](./errors.md)                    | Something specific is failing: a status code, a crash at startup, a failed deploy.        |
| [Deploy and rollback](./deploy-and-rollback.md) | You need to ship, or undo, a change.                                                      |
| [Dev loop](./dev-loop.md)                       | Day-to-day work: branches, checks, flags, decision records.                               |

## The first five minutes

1. **Is the API up?** `curl https://api-v2.caretosher.com/health` should answer `200` with
   `"status":"ok"`. (Its `version` field reads `0.0.0-dev` even in prod; the deploy does not set it.)
2. **What changed?** Look at the latest `cd-main` run in GitHub Actions. Most incidents follow a
   merge.
3. **What is failing?** Open the **Caregiver-Prod-Overview** dashboard in CloudWatch (us-east-2):
   errors, p95 duration, invocations and throttles, in 5-minute buckets.
4. **Why?** Run the "errors in the last hour" query from [Logs](./logs.md).
5. **Undo, if a merge caused it.** Revert the PR. See [Deploy and rollback](./deploy-and-rollback.md).
