# Product Requirements

## About this document

This document is moving into the docs site, one area at a time (ADR 0014). What it is, the problem,
the goals, and how screens are described are now on [The product](https://docs.caretosher.com/product). Moved areas are replaced
below with a link to their page. Everything still here is still the authority for its area.

## Definitions

Moved to [Definitions](https://docs.caretosher.com/product/definitions).

## UX flows

How the areas fit together, and how each area's screens are described, are on
[The product](https://docs.caretosher.com/product#the-areas).

### Getting into the app

Moved to [Getting in](https://docs.caretosher.com/product/getting-in).

### Home

Moved to [Home](https://docs.caretosher.com/product/home).

### Trackers

Moved to [Trackers](https://docs.caretosher.com/product/trackers).

### Team

Moved to [Team](https://docs.caretosher.com/product/team).

### Settings

Moved to [Settings](https://docs.caretosher.com/product/settings).

### Insights

Moved to [Insights](https://docs.caretosher.com/product/insights).

## Open questions

1. **How long is the grace period, and is the forty-eight-hour window the same setting?** An
   occurrence becomes unrecorded the moment its time passes, which is merely true and costs nobody
   anything. An alert is different: a dose given at 8:05 should not raise one at 8:01, so a grace
   period has to pass before an unrecorded-care alert fires. The likely shape is a configurable
   grace period defaulting to one hour after the scheduled time. What remains open is what it is
   configured on — the schedule, the tracker, or the care team — and how it relates to the
   forty-eight hours after which an unrecorded occurrence stops asking for attention. Those are two
   durations at opposite ends of the same interval, and a team that can set one but not the other
   would reasonably ask why.

2. **Should coverage route notifications?** Today reminders and alerts reach the whole team
   regardless of who is assigned, and a roster is purely informational. A roster that decided who
   got notified — reminding whoever is on duty, alerting them first when care goes unrecorded —
   would cut notification fatigue and give the roster a reason to stay accurate, since a stale one
   would be felt immediately. What holds this back is the edge cases rather than the idea: which
   notifications should route at all (a dose coming due is a task and belongs to whoever is on duty,
   while a reading outside its threshold is information the whole team wants either way), who hears
   about it during hours nobody is assigned, and how a caregiver stays informed about a receiver
   they are not on duty for.

3. **What clears an alert its entry no longer supports?** Home says an alert stands until the care
   changes — a range alert until a later reading comes back in range, a gap until someone logs the
   tracker — which is right when the record is right, but says nothing about the record itself
   changing underneath. A caregiver who mistypes 240/160, sees the alarm, and deletes the reading
   has removed the only evidence for an alert that by the stated rule keeps standing, and correcting
   the value rather than deleting it lands in the same place. This is no longer a corner: a range
   alert leads to the entry that raised it, so the reading and the two buttons that change it are
   the first thing a caregiver sees after tapping the alarm. The likely shape is that an alert is
   re-evaluated whenever the entries beneath it change, so one whose only supporting reading is
   corrected or deleted clears on its own. What remains open is how far that reaches — a gap alert
   depends on the absence of entries and an unrecorded-care alert on an occurrence rather than a
   value, and both can be resurrected by a deletion as easily as dismissed by one — and whether a
   cleared alert should leave any trace. A team that saw an alarming reading in the morning and by
   evening finds neither the alert nor the reading has been told nothing about what happened, which
   is its own kind of wrong.

4. **Does an entry stay with its occurrence when its time is edited to another day?** Logging a
   scheduled entry attaches a record to a plan, and the PRD already holds that the plan does not
   move: a caregiver logs the occurrence with the time the care actually occurred rather than
   bending the schedule to match. Editing afterward tests how far that stretches. Correcting last
   night's dose from 8pm to 9pm is plainly the same care; dragging it to the following afternoon is
   plainly not, and somewhere between the two the record stops describing the occurrence it is
   attached to. The likely shape is that the entry stays attached however its time is edited,
   because the caregiver said this is the care that occurrence was for and no later edit unsays it.
   What remains open is whether there is a distance at which the app should stop believing that,
   whether a caregiver should be able to detach an entry deliberately — leaving the occurrence
   unrecorded again and the entry standing on its own — and what Monday's timeline and Monday's
   insights should make of an occurrence fulfilled by an entry timed for Tuesday.
