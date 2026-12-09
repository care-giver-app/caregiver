---
title: The product
sidebar_position: 1
description: What CareToSher should do, the problem it solves, and how its areas fit together.
---

# The product

This section describes what the app should do.

## How to read this section

This section is the authority on the product. When it and the app disagree, this section is right
and the app is what changes. It describes the target, not what is built today, and parts of it are
ahead of the app on purpose. Decisions about scope, behavior and vocabulary are made here first.

It stays at the level of what a caregiver sees and does. It does not cover files, functions,
endpoints, or how a client is built. Those change much faster than the product does. The
[Architecture](../architecture/index.md) and [API](../api/index.md) sections cover them.

Anything still undecided is written down. Each area ends with its gaps, so a path nobody has thought
through is visible before it is built. Decisions still to be made are in the
[PRD's open questions](https://github.com/care-giver-app/caregiver/blob/main/docs/PRD.md#open-questions).

The product spec is moving here from `docs/PRD.md` one area at a time
([ADR 0014](../decisions/0014-docs-site-replaces-prd.md)). Until an area has moved, it is still in
the PRD.

The words the product uses, such as _care team_, _entry_ and _alert_, are defined on
[Definitions](./definitions.md).

## The problem

When someone needs care, several caregivers often share it and need to coordinate. Each caregiver
needs a way to log the care they give and to see what the others are doing. Every care receiver is
different, so caregivers only want to track what matters for that person. Today, caregivers have no
easy way to see the care given over time, or to connect it to what is happening in the care
receiver's life.

## Goals

- Caregivers have one place to organize and track the care they give to the care receivers they
  share.
- Caregivers learn about the care receiver's life through trends and charts.
- Caregivers get reminders about upcoming care, and alerts when a logged value is outside its
  expected range.
- Caregivers are confident they are not doing the same care twice or missing important care, even
  when several people are involved.

## The areas

The app has five areas, plus Insights, which is deferred.

| Area       | What it covers                                                    | Where it is described                                                             |
| ---------- | ----------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Getting in | Landing, sign in, sign up, and joining or creating a team.        | [Getting in](./getting-in.mdx)                                                    |
| Home       | A tab. One care receiver, right now.                              | [Home](./home.mdx)                                                                |
| Trackers   | Pushed from Home. A care receiver's trackers and their entries.   | [Trackers](./trackers.mdx)                                                        |
| Team       | A tab. Care teams, care receivers and caregivers.                 | [PRD](https://github.com/care-giver-app/caregiver/blob/main/docs/PRD.md#team)     |
| Settings   | A tab. The caregiver's account and this device.                   | [PRD](https://github.com/care-giver-app/caregiver/blob/main/docs/PRD.md#settings) |
| Insights   | A tab. Deferred: only a placeholder, so no screen points nowhere. | [PRD](https://github.com/care-giver-app/caregiver/blob/main/docs/PRD.md#insights) |

Home, Team, Settings and Insights are the four tabs. Trackers has no tab of its own. It is pushed
from Home, because it is about one care receiver, and Home is where a care receiver is being looked
at.

The areas hand off to each other in a few places:

```mermaid
flowchart LR
    GettingIn["Getting in<br/>landing · sign in · sign up<br/>join or create a team"]
    Home["Home (tab)<br/>one receiver, right now"]
    Trackers["Trackers<br/>pushed from Home"]
    Team["Team (tab)<br/>teams · receivers · caregivers"]
    Settings["Settings (tab)<br/>your account, this device"]
    Insights["Insights (tab)<br/>deferred"]

    GettingIn -- "signed in, or joined a team" --> Home
    Home -- "All trackers · a gap alert" --> Trackers
    Home -- "the header, to a care receiver" --> Team
    Home -- "tab bar" --> Team
    Home -- "tab bar" --> Settings
    Home -- "tab bar" --> Insights
    Team -- "pick a care receiver" --> Home
    Settings -- "team notification settings" --> Team
```

## How screens are described

Each area page ends with its screens: a map of the whole area, then a section per screen with its
own diagram. Both are drawn from a data file beside the page, `<area>.screens.yaml`.
`scripts/check-screens.py` reads every one of those files and fails when an exit names a screen that
does not exist, when nothing leads to a screen, when a screen has no way out, or when a screen is
described twice.

Every screen is described once, in one area. A screen reached from three places is still one
screen. Where it is reached from is shown by the other screens' exits.

Each screen has these fields:

| Field      | What it says                                                                                                                |
| ---------- | --------------------------------------------------------------------------------------------------------------------------- |
| `screen`   | Its name. No two screens in the app share a name.                                                                           |
| `kind`     | How it is shown: `tab`, `push` or `sheet`.                                                                                  |
| `scope`    | What it is about, and what reloads when that changes. Shown as **About**.                                                   |
| `contains` | What is on it. Shown as **On it**.                                                                                          |
| `exits`    | Every action that leaves it (below).                                                                                        |
| `empty`    | What it shows when there is nothing to show; a list when it can be empty in several ways. Left out when it cannot be empty. |
| `failed`   | What it shows when it cannot load. Left out when that needs no special handling.                                            |
| `open`     | Questions nobody has answered. Each one also has a bullet under the area's gaps.                                            |

An exit has an `action` (what the caregiver does), a `to` (where it goes) and an `as` (how it
goes). It has a `when` if it depends on a condition, and `admin: true` if only admins see it. An
exit has exactly one destination. A choice between two screens is two exits with different `when`s,
because one arrow cannot point at two screens.

The `as` decides what going back does:

| `as`    | What happens                                                      | How you get back                    |
| ------- | ----------------------------------------------------------------- | ----------------------------------- |
| `push`  | A new screen opens on top.                                        | A back button.                      |
| `sheet` | A card slides up over the current screen, which stays underneath. | Dismiss it, back to what opened it. |
| `swap`  | The new screen replaces the current one.                          | There is no back, on purpose.       |
| `stays` | Nothing opens. The screen updates where it is.                    | Nothing to go back from.            |
| `tab`   | Switches tabs. The tab you left keeps its place.                  | Tap the original tab.               |
| `root`  | Throws away the whole stack and starts again.                     | There is no back. Nothing is left.  |
| `back`  | Returns to the screen underneath.                                 | You are already back.               |
| `out`   | Hands off to something outside the app.                           | iOS handles that, not the app.      |

`???` marks something nobody has decided yet. It is a correct entry, not an unfinished one.
