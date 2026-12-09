---
title: Definitions
sidebar_position: 2
description: The words the product uses, what each one means, and the rules that come with it.
---

# Definitions

These are the words the product uses. Every page in this section uses them with these meanings.

## People and teams

### Caregiver

A caregiver is a person who helps care for a care receiver and logs entries about that care. Every
member of a care team is a caregiver. A caregiver can belong to more than one care team.

A caregiver can close their account. Closing it removes the person: their name, their email address,
and their way to sign in. It does not remove the care they recorded. Every entry and journal note
they wrote keeps its values, its time and its place in the timeline. The name shown against it
becomes **a former caregiver**.

The record belongs to the care receiver and the team, not to the person who typed it. A family
should not lose six months of readings because the person who took them left.

### Care receiver

A care receiver is a person being cared for. Entries are logged about them.

**Time zone.** Each care receiver has a time zone. Every clock time about them uses it: when a
schedule fires, when a scheduled entry is due, when it becomes unrecorded, and where one day ends
and the next begins. Caregivers always see a receiver's times in the receiver's time zone, whatever
time zone the caregiver is in. That way everyone on a team means the same time when they say "the
evening dose".

If a receiver's time zone changes, for example because they move or spend the winter somewhere
warmer, their routines keep the same clock times in the new zone. An 8:00am dose is the dose taken
after waking up, not a dose taken at one exact instant.

**Archiving.** A care receiver can be archived when the team stops caring for them, for example
because they moved into a facility or died. Archiving stops what happens next and keeps what
already happened, the same way pausing a tracker does:

- The receiver leaves Home, the receiver switcher and Quick log.
- Their schedules stop creating entries.
- Nothing about them reminds or alerts anyone.
- Everything recorded about them stays. The team can still read it from Team, but nobody can change
  it.

An admin can restore an archived receiver, and everything comes back as it was.

The app has no way to delete a care receiver. A team that has just lost someone should not be one
tap away from erasing the last year of that person's care. A delete would also remove every other
caregiver's entries and notes. To erase a receiver completely, a family asks support, and support
removes everything recorded about them.

### Care team

A care team is a shared space that holds one or more care receivers and the caregivers who look
after them. Every care receiver, tracker and entry belongs to exactly one care team.

**Joining and leaving.** A caregiver joins by invitation and can leave at any time. Leaving removes
their access, not their record. Every entry and journal note they wrote stays where it was, under
their name.

Leaving also removes them from the roster:

- Their assignments that have not started yet are removed.
- An assignment they are partway through ends when they leave.
- Any coverage schedule that names them ends that day.
- Their assignments that are already over stay, and still say who was responsible.

The team then sees that time as uncovered. It should not count on someone who can no longer open the
app.

**Always an admin.** A team always has at least one admin. Nothing anyone does can leave a team
without one. The last admin cannot demote themselves, leave the team, or close their account until
someone else has been promoted. A team with no admin could never again invite a caregiver, add a
receiver or create a tracker, and nothing in the app could fix that.

**Closing a team.** A care team ends when its last caregiver closes it. The last caregiver on a team
is always its last admin, and the last admin cannot leave. If the app refused them a way out, the
team would be left with nobody able to join it and a receiver's whole record that nobody could reach.
So the last caregiver is offered **Close this care team** instead of Leave. The team is archived:
nobody can reach it any longer, and everything recorded in it is kept.

As with a receiver, erasing a team completely is something support does when asked. It is never a
button in the app.

### Admin

Admin is a role held by one or more caregivers on a care team. Admins:

- invite and remove caregivers
- promote other caregivers to admin, and demote them again
- manage the team's care receivers, trackers, care instructions and coverage

The caregiver who creates a care team is its first admin.

Every caregiver, admin or not, logs entries and can see who else is on the team and what role they
have. Admins also manage how the team is set up.

### Invitation

An invitation is how a caregiver joins a care team. An admin creates an invitation for one email
address. The admin then shares it with that person however they normally talk to them. The app does
not send email for them.

**Two ways to redeem it.** The usual way asks nothing of the person invited. If they sign up with
the address they were invited at, they find the invitation waiting in the app and accept it. There
is no code or link to carry between apps.

Sometimes that address will not work. The person might use Apple's Hide My Email, or sign up with a
different address than the one the admin had. For those cases every invitation also has an **invite
code**. The admin copies the code and sends it, and the person pastes it into the app. So a wrong
guess at someone's email is a small annoyance, not a dead end.

The code is long and random, not short enough to read aloud, because it is always copied and pasted.
Nobody should be able to reach a care team by guessing a code. An admin can copy the code again from
the team's pending invitations for as long as it is unused.

**Nobody becomes an admin through an invitation.** Every invitation joins a team as a caregiver. An
admin is made only when an existing admin promotes someone already on the team, by name. Promoting
is a deliberate choice about a person the admin can see. A code can be passed along to anyone, so it
should not carry that power. The first admin of a team is whoever created it.

**Limits.** An invitation can be used once and expires after two weeks, so a code shared once does
not stay usable.

An admin cannot create an invitation for someone already on the team. An invitation redeemed by
someone already on the team is refused when it is redeemed. The second check is the one that
matters, because the first one can be got around. Two invitations sent by mistake leave one still
usable after the other is accepted. Someone using Hide My Email may accept with an address their
invitation never named. So no check against an email address can be relied on. The app checks
membership instead, at the moment of redeeming, which is the only moment it counts.

## Coordinating care

### Assignment

An assignment is a span of time when a named caregiver is responsible for a care receiver.
Assignments answer "who has Thursday?". They make coverage visible, so two caregivers do not both
drive over, and so the team can see time nobody is covering before it happens instead of finding out
afterward.

An assignment is a way to coordinate, not a permission:

- Every caregiver can log entries for any receiver on their team at any time, assigned or not.
- Reminders and alerts do not depend on who is on duty.
- Assignments can overlap, because a family member and a paid aide are often there together.
- Time nobody is assigned to is uncovered. Nothing else happens.
- An assignment covers a care receiver as a whole, not particular trackers.

**Coverage is optional.** Many teams coordinate informally and never need a roster. A team that keeps
none has no assignments, and nothing else in the app changes.

Admins manage the roster: they create, change and reassign a team's assignments and coverage
schedules.

### Coverage schedule

A coverage schedule is a repeating rule that creates assignments, such as "Trevor, every Tuesday
8am–4pm". A care receiver can have any number of coverage schedules, so a team can describe a real
rotation. A schedule can end on a set date, so a temporary arrangement stops on its own.

**Changing one assignment.** A single assignment the schedule created can be given to another
caregiver without changing the rule. Covering one Tuesday for someone does not rewrite the routine.

**Changing the rule.** When the rule changes later, for example a later start or a different day, the
app redraws the assignments still ahead. It does not redraw any that someone already changed by
hand. If someone agreed to cover a Tuesday, it stays theirs. Tidying up a rule should not quietly
undo a favor. An assignment changed by hand no longer belongs to any rule, and from then on it stays
or goes on its own.

**Removing or ending a schedule.** An admin can remove a schedule completely. Removing it keeps the
past and stops the future:

- Assignments it created for days already over stay, and still say who was responsible.
- Assignments still ahead are removed with the rule.

Giving a schedule an end date does the same thing, at a later point. A rotation ending is as ordinary
as dropping a single Thursday. If the only way to stop a rule were to delete every Tuesday it ever
created, teams would leave the rule in place instead.

## About a care receiver

### Care instructions

Care instructions are a written description of how to care for one care receiver. The team's admins
write them, and every caregiver can read them. They hold the standing knowledge no tracker can: the
morning pills go down with food, the walker comes along for anything past the kitchen, the hearing
aid goes in before anyone tries to talk.

A care receiver has one set of instructions. They belong to the receiver, not the team, because two
receivers on the same team are cared for differently.

**One free-form document.** The instructions are a single document an admin writes in their own
words. There is no list, no categories and no fields. Care is described in sentences, and when an
app asks which category something belongs to, people stop writing.

The document shows who last changed it and when. A caregiver reading it at 2am can tell current
instructions from something written a year ago and never checked since.

**Emergency contacts.** Beside the document is a list of emergency contacts. Each one has a name, a
relationship and a phone number. These are real fields, not text inside the document, so a
caregiver can call straight from the screen. They should not have to pick a number out of a
paragraph while something is going wrong. A receiver can have any number of emergency contacts, in
the order the admin sets, or none.

Admins write the instructions and the contacts. Every caregiver reads them. Care instructions are
reference, not activity. Nothing is logged against them, and they never appear in a timeline or an
insight.

## Tracking care

### Tracker

A tracker is something a care team wants to keep track of about one care receiver: blood pressure,
meals, mood, medication given. A tracker has a name, an icon and a color, and it defines the fields
captured each time it is logged. A tracker belongs to one care receiver, so two receivers on the same
team can be tracked differently.

**Color.** A tracker's color belongs to the tracker. It is the same color everywhere the tracker
appears, so a caregiver can pick out medication from nine rows before reading any of them. The color
never changes to show that something is wrong. Problems are described in words. If a color meant
medication on Monday and trouble on Tuesday, it would mean nothing on either day.

**Pausing.** A tracker can be paused when a team stops tracking something, for example blood
pressure taken daily for a month after a hospital stay, or a pill that came off the regimen. Pausing
stops the future and keeps the past:

- No new entries can be logged against it.
- Its schedules stop creating entries.
- Its thresholds stop raising alerts.
- It leaves Home and the list of trackers to log.
- Everything already logged stays where it was, in its timelines and insights. In an insight, the
  series ends on the day the team stopped.

Care that happened is not undone by a decision made later. If a team had to erase a month of
readings to stop taking them, it would keep the tracker and quietly stop using it instead.

A pause does not promise the tracker will come back. It is called a pause because it can come back,
not because it has to. Admins pause and resume trackers. A resumed tracker comes back with its
history.

### Field

A field is one piece of data a tracker captures, such as "Systolic" (a number, in mmHg) or "Mood" (a
choice from a list). A field holds one of these:

- a number
- free text
- yes or no
- a choice from a fixed list
- a date and time

Each field is required or optional. A tracker has zero or more fields. A tracker with no fields
records only that the thing happened.

The field's type decides which insights it can have. Numbers plot as values over time. Choices and
yes/no plot as how often each answer happened.

**Pausing a field.** A field can be paused. That stops the field being collected without removing
what it already collected:

- It leaves the logging form, so caregivers are no longer asked for it.
- Its values stay on every entry that already has them.
- Those values still plot in insights. The series ends on the day it was paused.
- Its range stops raising alerts, because a reading nobody takes any more can never come back in
  range.

This is the same idea as pausing a tracker, one level down, for the same reason. A team that
stopped taking a pulse alongside blood pressure still took those pulses. A paused field resumes
where it left off.

A field is never deleted, because deleting it would delete real readings.

**Choice fields.** A choice field allows one answer or several, decided when the field is created.
How much of a meal was eaten has one answer. The symptoms someone had this morning may have three.

Its options can be added, renamed and retired, but never deleted:

- A retired option leaves the logging form, like a paused field. Every entry that chose it still
  shows it.
- A renamed option shows its new name everywhere, because it is still the same option. A team that
  misspelled "Okay" can fix it, and last month's entries will match this month's.

### Threshold

A threshold is an optional expectation on a tracker. It comes in two forms:

- A **range** on a number field: an expected low and high, such as 90/60 to 140/90 for blood
  pressure. It raises an alert when a logged value is outside it.
- A **gap** on the whole tracker: the longest the team will go without logging it, such as three
  days for a shower. It raises an alert when that much time passes with no entry.

The two forms catch opposite problems. A range notices care that happened and went wrong. A gap
notices care that did not happen.

A gap is the only threshold a tracker with no fields can have, because that tracker records only
that something happened. A gap lets a team watch care that should happen regularly without tying it
to a clock time.

**When a gap starts counting.** A tracker that has never been logged counts from the day it was
created. The gap starts watching straight away instead of waiting for a first entry. A resumed
tracker counts from the day it was resumed, for the same reason: nobody was expected to log it while
it was paused.

**Schedules or a gap, never both.** Care that a schedule already plans is watched by unrecorded-care
alerts. One missed piece of care should never be reported twice by two different alerts. So a
tracker has schedules or a gap, not both. When an admin changes one, the app tells them what they
are about to lose.

### Tracker template

A tracker template is a ready-made tracker: name, icon, color, fields and thresholds. An admin starts
a new tracker from a template instead of building it from nothing. Weight arrives already set up as a
number in pounds, with a range. A shower arrives with no fields and a gap of a few days.

**A starting point only.** Everything a template brings can be changed before the tracker is
created. After that, the tracker has no link back to the template. A team may rename their tracker,
drop a field they never take, or widen a range to what their doctor actually said. That describes
their own care, and the template has no say in it later.

Templates have no schedules. When care happens is the one thing a template cannot know: the same
medication is taken twice a day by one person and on Mondays by another.

**What the templates are.** The templates are the care the first family on the app actually tracks.
A list drawn from real use holds things somebody has already found worth logging.

| Template             | Fields                                  | Threshold                                                           |
| -------------------- | --------------------------------------- | ------------------------------------------------------------------- |
| Weight               | a number, in pounds                     | a range a weight is expected to stay inside                         |
| Walk                 | a number, in minutes                    | none; no walk is too long or too short                              |
| Mood                 | one choice: how someone seemed          | none; no answer is wrong                                            |
| Urination            | one choice: a color                     | none; no answer is wrong                                            |
| Bowel movement       | one choice: an amount                   | a gap of a few days                                                 |
| Shower               | none; what matters is that it happened  | a gap of a few days                                                 |
| Medication           | none; logging it records the dose given | none; its regimen watches it, and a template cannot bring a regimen |
| Doctor's appointment | who, where, why, and what came of it    | none                                                                |

A doctor's appointment is the one template a team mostly plans ahead instead of logging afterward.

The list is short on purpose. Between them, the templates show every kind of tracker: fields watched
by a range, fields watched by nothing, and no fields watched by a gap. An admin whose care is not in
the list builds it from nothing, having already seen one of each.

### Entry

An entry is a record on a tracker: its field values, an optional note, and a time. Every entry is in
one of four states:

- **Scheduled**: planned for a future time, not logged yet.
- **Logged**: a caregiver logged it. It shows when the care happened and who logged it.
- **Unrecorded**: its scheduled time has passed and no caregiver has logged it yet.
- **Skipped**: a caregiver marked it as not happening, before or after its time. It shows who
  skipped it and when, and a note if they left one, usually saying why.

**Only a caregiver logs care.** An entry becomes logged only when a caregiver logs it. Time passing
never logs anything, so the app never records care nobody gave.

**Unrecorded is not missed.** When a scheduled entry's time passes, the app moves it to unrecorded.
That says only what the app saw: the time came and went and nothing was written down. It does not
say the care was not given. A dose can be given by someone whose hands are full and written down
three hours later. Calling that a missed dose in the meantime would tell the team something false
about a caregiver who did their job.

Unrecorded is not final. A caregiver can log an unrecorded entry at any time later and set the time
the care actually happened. Someone catching up on the week at the weekend is filling in the record,
not admitting a failure.

**Skipping.** A skip is a decision, not a failure of care, so a skipped entry never counts as
unrecorded. A skip shows who made it for the same reason a logged entry shows who logged it.

An unrecorded entry can be skipped. It then becomes skipped instead of being both, because the
caregiver is making a decision whenever they make it.

A skip can be corrected. A caregiver who skipped the evening dose and then learns it was given can
edit the entry and log it. It moves from skipped to logged, and the care is back in the record. A
skip is a judgement about what happened, and a judgement made on wrong information should be
fixable by whoever finds out the truth.

Only planned care can be skipped. An entry logged without a plan records care that already happened,
so there is nothing left to decide.

Entries are what every insight is made from. Entries and journal notes together make up every
timeline.

**Anyone can edit or delete any entry.** Any caregiver can edit or delete any entry, whoever logged
it. A family that shares the care of one person shares the record of it too. The caregiver who
notices a blood pressure reading is a digit short is rarely the one who typed it.

An entry shows who logged it. If it has been changed since, it also shows who changed it last and
when. A caregiver reading a value with someone's name on it can tell whether it is still what that
person logged.

**Deleting an entry that fulfilled a plan.** Deleting a logged entry that fulfilled a scheduled one
does not delete the plan. The occurrence goes back to scheduled, or to unrecorded if its time has
passed. Logging is what made the entry logged, so undoing the log undoes only that. A caregiver who
logged the evening dose against the wrong receiver should be left with an evening dose still
waiting, not with an evening that was never planned.

An entry logged without a plan fulfilled nothing, so deleting it just removes it.

Deleting a skip works the same way: the occurrence goes back to waiting. Editing a skip into a log
says the care happened after all. Deleting the skip says only that it should not have been skipped.
A caregiver who skipped the wrong dose needs to undo the skip without claiming the care was given.

The occurrence comes back only if its plan still exists:

- If its time is still ahead and the tracker has been paused, or the schedule removed, since then,
  it does not come back. Pausing or removing would have taken it anyway.
- If its time has passed, it comes back as unrecorded, the same as past care when a tracker is
  paused.

What comes back is the plan's pre-filled values, and nothing a caregiver wrote. A note belongs to
the record, not the plan. It is what someone said when they logged or skipped the care, so undoing
that removes the note too, even one written when the entry was planned by hand. Anything the next
caregiver needs to know before the care, such as what an appointment is for, belongs in a field.
Fields are pre-filled from the plan and come back with it.

### Scheduled entry

A scheduled entry is an entry planned for a future time, such as an upcoming appointment or a dose
due this evening. The app looks ahead to scheduled entries and reminds caregivers about them.

A scheduled entry is created by hand or by a tracker schedule. One created by hand can have
everything filled in that can be known ahead of time, such as the dose or which pills, just like one
a schedule creates. Only what nobody can know until the care happens is left blank.

**Logged only on purpose.** A scheduled entry becomes logged only when a caregiver logs it on
purpose, either by opening it or by choosing it from Quick log's list. The app never attaches a log
to a scheduled entry by itself. It never guesses from a nearby log that one was meant. That way this
morning's dose can never be mistaken for yesterday's: what the caregiver chose is what they
recorded.

**Its time does not move.** A scheduled entry's time comes from its schedule, and it does not move
on its own. A schedule that shifts one occurrence at a time stops describing the routine it exists
to describe. If the care happens at a different time, the caregiver logs it with the time it
actually happened. If it will not happen at all, they skip it.

### Tracker schedule

A tracker schedule is a repeating rule on a tracker that creates scheduled entries, together with
the field values it fills in ahead of time. A tracker can have any number of schedules, so one
tracker can describe a real regimen: a morning dose and a different evening dose, or one set of
medications on Monday, Wednesday and Friday and a different set on Tuesday and Thursday.

A schedule can end on a set date, so a course of treatment stops on its own. Each schedule has a
label a caregiver can type. If it is left blank, the app makes one from the schedule, such as
"Med A — MWF, 8:00am".

A tracker does not need a schedule. Entries can always be logged without a plan.

**Removing a schedule.** An admin can remove a schedule. Removing it removes the plan, not the care:

- Every occurrence still waiting is removed with the rule.
- Every entry already logged, skipped or unrecorded stays where it was.

This is what pausing a tracker does, one level down, for the same reason. A team that stopped a
regimen still followed it until then. If the only way to remove a schedule were to erase a month of
doses, teams would keep the schedule.

### Journal note

A journal note is something a caregiver wants to say about a care receiver's day that no tracker
captures: the morning was rough and breakfast was half eaten; a granddaughter visited and the mood
lifted for the afternoon; the new pills seem to make the evenings foggy. A journal note is free text
with a time and an author. Any number of caregivers can write any number of notes about one day.

**Why notes exist.** Not all care worth knowing about can be counted. Making something a tracker
means deciding ahead of time which parts of it matter enough to be fields. If every observation had
to clear that bar first, most observations would never be written down.

**Where notes appear.** Notes sit in the daily timeline, in time order with that day's entries,
because the point of writing one is that the next caregiver reads it. A note carries the time it is
about, not the time it was typed. A caregiver writing up Tuesday on Wednesday morning puts it on
Tuesday.

**Notes notify nobody.** Reminders and alerts are about the clock: care that is coming, or care that
went wrong. A journal note is neither. People find a note by reading the day, not by being
interrupted. If a note reached five phones the moment it was typed, people would think twice before
writing one.

**Editing.** Every caregiver writes journal notes. Any caregiver can edit or delete any note, for the
same reason as entries. A note shows who wrote it. If it has been changed since, it also shows who
changed it last and when. A caregiver reading words with someone's name on them can tell whether they
are still that person's words.

**Notes are not entries.** They are not attached to a tracker, have none of an entry's four states,
and are never plotted. Free text has no shape a chart could show, and a day with three notes in it
did not have more care in it.

## Notifications

### Reminder

A reminder is a notification that a scheduled entry is coming up.

### Alert

An alert is a notification that something needs attention:

- a logged value was outside its range
- a tracker went longer than its gap without an entry
- scheduled care went unrecorded

**Unrecorded-care alerts are optional.** They are turned on for each schedule or one-off scheduled
entry, because not all care needs one. A dose nobody wrote down matters. A walk nobody wrote down may
not.

**They stop after 48 hours.** An occurrence raises an alert for forty-eight hours after its scheduled
time, then goes quiet. Nobody can act on an alarm about a dose three days ago, and alarms nobody can
act on teach a team to stop reading them. The occurrence stays unrecorded and stays in the record.
It just stops alerting.

Reminders look ahead. Alerts look back.

### Notification

A notification is how a reminder or an alert reaches a caregiver. There are two channels:

- **Push**, to the device. The phone allows or refuses push notifications, not the app. So the app
  shows what the phone has decided, instead of pretending to control it. A switch that reads "on"
  while the phone is refusing notifications is worse than no switch.
- **Email**. This is the app's own channel, and a caregiver can turn it off.

A caregiver picks their channels once, for their whole account, because how someone wants to be
reached does not change between care teams. What they want to be told about does change, so that is
set for each care team separately.

## Insights

### Insight

An insight is any chart or summary of a tracker's entries: blood pressure readings over time, a
trend line, or a count of how often something happened.

Insights use logged entries only. Scheduled, unrecorded and skipped occurrences are left out until a
caregiver logs them. Nothing planned, nothing only expected, and nothing deliberately skipped is
ever plotted as if it happened.

Journal notes are never plotted. They hold text, not values, so there is nothing in them to chart.
