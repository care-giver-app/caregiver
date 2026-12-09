---
title: Open questions
sidebar_position: 9
description: Decisions about the product that are still to be made.
---

# Open questions

These are product decisions that have real trade-offs and have not been made yet. Each one says what
is likely and what is still open. A smaller hole in one area is a gap on that area's page instead.

## 1. How long is the grace period, and is the 48-hour window the same setting?

An occurrence becomes unrecorded the moment its time passes. That is simply true, and it costs nobody
anything.

An alert is different. A dose given at 8:05 should not raise an alert at 8:01. So a grace period has
to pass before an unrecorded-care alert fires.

**Likely:** a grace period that can be configured, defaulting to one hour after the scheduled time.

**Still open:**

- What the grace period is set on: the schedule, the tracker, or the care team.
- How it relates to the forty-eight hours after which an unrecorded occurrence stops asking for
  attention. The two are durations at opposite ends of the same stretch of time. A team that could
  set one but not the other would reasonably ask why.

## 2. Should coverage decide who gets notified?

Today, reminders and alerts reach the whole team, whoever is assigned. A roster only gives
information.

A roster that decided who got notified would remind whoever is on duty, and alert them first when
care goes unrecorded. That would reduce notification fatigue. It would also give teams a reason to
keep the roster accurate, because a stale roster would be noticed straight away.

**What holds this back** is the edge cases, not the idea:

- Which notifications should be routed at all. A dose coming due is a task, and belongs to whoever
  is on duty. A reading outside its threshold is information the whole team wants either way.
- Who is notified during hours nobody is assigned.
- How a caregiver stays informed about a receiver when they are not on duty.

## 3. What clears an alert when its entry no longer supports it?

Home says an alert stays until the care changes: a range alert until a later reading is back in
range, a gap alert until someone logs the tracker. That is right when the record is right. It says
nothing about the record itself changing.

For example, a caregiver types 240/160 by mistake, sees the alert, and deletes the reading. They have
removed the only evidence for the alert, but by the stated rule the alert stays. Correcting the
value instead of deleting it has the same result.

This is a common case, not a corner case. A range alert opens the entry that raised it, so the
reading, and the two buttons that change it, are the first thing a caregiver sees after tapping the
alert.

**Likely:** an alert is checked again whenever the entries behind it change. So an alert whose only
supporting reading is corrected or deleted clears by itself.

**Still open:**

- How far that goes. A gap alert depends on entries not existing, and an unrecorded-care alert
  depends on an occurrence, not a value. A deletion can bring either back as easily as it can clear
  one.
- Whether a cleared alert should leave any trace. A team that saw an alarming reading in the morning,
  and by evening finds neither the alert nor the reading, has been told nothing about what happened.
  That is wrong in a different way.

## 4. Does an entry stay with its occurrence when its time is edited to another day?

Logging a scheduled entry attaches a record to a plan. The spec already says the plan does not move:
a caregiver logs the occurrence with the time the care actually happened, instead of moving the
schedule to match.

Editing afterward tests how far that goes. Correcting last night's dose from 8pm to 9pm is clearly
the same care. Moving it to the next afternoon clearly is not. Somewhere between the two, the record
stops describing the occurrence it is attached to.

**Likely:** the entry stays attached however its time is edited. The caregiver said this is the care
that occurrence was for, and a later edit does not take that back.

**Still open:**

- Whether there is a distance at which the app should stop believing that.
- Whether a caregiver should be able to detach an entry on purpose, leaving the occurrence
  unrecorded again and the entry standing on its own.
- What Monday's timeline and Monday's insights should show for an occurrence fulfilled by an entry
  timed for Tuesday.
