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

The only area of the app that is not about a care receiver. Home and Trackers reload when the active
receiver changes; Settings does not change at all, because it holds the caregiver's own account, how
they want to be reached, and the app itself. Nothing logged, nothing tracked, nobody else's.

It holds nothing about a care team either. Which teams a caregiver belongs to, who is on them,
whatever they might do to one, and which reminders and alerts they want from each all live on the
Team tab — for the same reason the notification split falls where it does. Settings is about the
person, and a care team is not a property of a person; it is a thing several people share.

**Your account and this device.** Who you are to the app, and how you get in and out of it.

Change name, Change email and Change password are sheets; Notifications is a pushed screen. A
caregiver's name is theirs to change, because it is what every entry and note they write is signed
with, on screens the whole team reads. Changing an address asks for the current password first,
because the code that follows only proves the new address belongs to someone, not that the someone
is you — without it, whoever picks up an unlocked phone could move the account to an address they
hold and reset the password from there. The code goes to the new address, and the change is not
finished until it is entered, because an address nobody can prove they hold is a way to lose an
account rather than a way to reach someone.

These sheets say plainly what went wrong: a current password that is not right, a code that is
wrong, a code that has expired. Sign in is vaguer because it must not confirm that an account exists
to whoever is typing, but a caregiver here is already signed in on this device, and the vagueness
would protect nothing while costing them the answer.

**Face ID** is a switch here rather than a one-time offer. The sheet that appears the first time a
caregiver reaches Home is only the first time it is asked; afterwards this is where it is turned on
and off, so a caregiver who declined it once is not locked out of it forever.

**About this app** holds the version, the terms and the privacy policy a caregiver agreed to at
signup, and **Send feedback**: the way a caregiver reports a bug or suggests something. It is
written in the app rather than in a mail client, because a report that already carries the app's
version and the device it ran on can be acted on, and one that has to describe them from memory
usually cannot.

A caregiver picks what kind of thing it is (a bug, a suggestion, something else), writes it, and
sends it. It goes with their account, so the people behind the app can write back by email, and the
sheet ends by saying so. A switch sends it anonymously instead, and anonymous means what it says:
nothing that identifies the caregiver goes with it or is kept with it. Not their account, not their
name, not their address. So an anonymous report ends without promising a reply. The version and the
device still go, because neither says who someone is, and a bug report without them is a guess.
Nothing sent is kept in the app. Feedback is a message, not a record.

It is kept where it is read, with no end date, because a bug report that comes back months later
is still worth having, and whoever sent it may ask for it to be deleted. An anonymous report can be
deleted only when the request points at the message itself, since nothing kept with it says whose
it was. Because it is kept, the sheet asks the caregiver, beside the message, to leave out health
details and care receivers' names: a report rarely needs them to be acted on, and a reading pasted
into it leaves the care team for an inbox the team does not control.

The support address stays on the screen as text, for anyone who would rather write an email. It is
the same handoff Landing offers, since before sign-in there is no account to send a form from. The
terms and the policy are read on the web rather than in the app, because they are the same
documents the App Store requires a link to, and a second copy would eventually disagree with the
first.

**Signing out** asks first, and says what it takes with it. Face ID switches off and the saved
password leaves the device; the remembered email stays and prefills the next sign in. A device two
caregivers share must not hand the second one the first one's account, and the email alone unlocks
nothing — it saves the person coming back a typing job and costs the person leaving nothing. This is
also what makes the promise elsewhere true: Face ID never prompts after a deliberate sign out,
because after a deliberate sign out there is nothing left on the device for it to unlock.

**Notifications** here are the channels only — whether the app reaches a caregiver by push, by email,
or neither. Push is shown as the phone has it rather than as a switch the app owns, with a way out to
the system settings when it is off, so a caregiver wondering why nothing arrives is told the true
reason. Which reminders and which alerts a caregiver wants from a particular care team is set with
that team, not here, because involvement differs from team to team while the way someone likes to be
reached does not. Notifications links there rather than only saying so, so the answer to where is
one tap rather than a set of directions.

**Closing an account.** The way out, and what it leaves behind.

Closing an account is a pushed screen rather than a row that opens a dialog, because it has something
to say before it asks anything: the account goes, and the care stays. Every entry and journal note
the caregiver wrote remains where it is, attributed to a former caregiver. The screen says so plainly
rather than leaving people to guess, since a caregiver who fears they are about to delete a year of
their mother's readings will simply never press it — and one who assumes the opposite deserves to
know before rather than after. It asks for the password, because an account left open on a borrowed
phone should not be closable by whoever picks it up.

An account cannot be closed while it is a care team's only admin. The screen names the team and asks
for someone else to be promoted first, on the same reasoning that stops that caregiver leaving: a
team nobody can manage is one no caregiver can be added to, and closing an account is not a way to
put a family in it. A caregiver who is alone on a team has nobody to promote, so for that team the
screen asks them to close it first instead — from that care team, where closing it says what it
takes with it — because a request they cannot carry out is not an answer.

Closing an account leaves every care team the way leaving does. The assignments still ahead of
the caregiver go, and a coverage schedule naming them ends that day, so the team sees that time as
uncovered rather than trusting it to someone who can no longer sign in. The ones already past stay,
because they say who was responsible.

#### Screens

```yaml
- screen: Settings
  kind: tab
  scope: >
    the caregiver themselves, this device, and the app. The only area not about
    a care receiver — it does not change when the active receiver does, and it
    holds nothing about a care team
  contains:
    - your name and email
    - password
    - >
      Face ID as a switch, so a caregiver who declined the one-time offer is not
      locked out of it forever. Any password change clears the stored
      credentials, so the switch is not the only thing that turns it off
    - notifications
    - about this app
    - sign out
    - close your account
  exits:
    - action: your name
      to: Change name
      as: sheet
    - action: Email
      to: Change email
      as: sheet
    - action: Password
      to: Change password
      as: sheet
    - action: turn Face ID on or off
      to: Settings
      as: stays
    - action: Notifications
      to: Notifications
      as: push
    - action: Sign out
      to: Sign out?
      as: sheet
    - action: Close your account
      to: Close your account
      as: push
    - action: About this app
      to: About this app
      as: push

- screen: About this app
  kind: push
  scope: the app itself, and how to reach the people behind it
  contains:
    - the app's version
    - the terms and the privacy policy a caregiver agreed to at signup
    - send feedback
    - >
      contact support, with support@caretosher.com shown as text and a tap that
      hands off to the mail app
  exits:
    - action: Send feedback
      to: Send feedback
      as: sheet
    - action: Terms
      to: the terms, on the web
      as: out
    - action: Privacy policy
      to: the privacy policy, on the web
      as: out
    - action: contact support
      to: the mail app, addressed to support@caretosher.com
      as: out

- screen: Send feedback
  kind: sheet
  scope: >
    one message from the signed-in caregiver to the people behind the app.
    Nothing sent is kept in the app
  contains:
    - what kind it is — a bug, a suggestion, or something else
    - the message
    - >
      a line beside the message asking the caregiver to leave out health
      details and care receivers' names
    - >
      send anonymously, off unless turned on. When on, nothing that identifies
      the caregiver goes with it — not their account, their name, or their
      address
    - the app's version and the device, which go either way
  exits:
    - action: Send
      to: >
        Send feedback, saying it was sent, and that any reply will come by
        email unless it was sent anonymously
      as: stays
    - action: Done
      to: About this app
      as: back
    - action: Cancel
      to: About this app
      as: back

- screen: Change name
  kind: sheet
  scope: >
    the signed-in caregiver's name, which every entry and journal note they write
    is signed with
  contains:
    - your name
  exits:
    - action: Save
      to: Settings
      as: back
    - action: Cancel
      to: Settings
      as: back

- screen: Change email
  kind: sheet
  scope: the signed-in caregiver's email address
  contains:
    - >
      your current password, since the code that follows proves only that the
      new address belongs to someone, not that the someone is you
    - the new address
    - then the code sent to it, since an address nobody can prove they hold is a
      way to lose an account rather than a way to reach someone
  exits:
    - action: Send code, with a current password that is not right
      to: Change email, saying the password is not right
      as: stays
    - action: Send code, with an address another account already uses
      to: Change email, saying that address is already in use
      as: stays
    - action: Send code, after too many wrong passwords in a short time
      to: Change email, saying to try again later
      as: stays
    - action: Confirm
      to: Settings
      as: back
    - action: Confirm, with a code that is wrong or has expired
      to: Change email, saying which, with a way to send a new code
      as: stays
    - action: Cancel
      to: Settings
      as: back

- screen: Change password
  kind: sheet
  scope: the signed-in caregiver's password
  contains:
    - current password
    - new password
    - confirm new password
  exits:
    - action: Save
      to: >
        Settings, with every other session ended and stored credentials cleared,
        while this device stays signed in
      as: back
    - action: Save, with a current password that is not right
      to: Change password, saying the current password is not right
      as: stays
    - action: Save, after too many wrong passwords in a short time
      to: Change password, saying to try again later
      as: stays
    - action: Cancel
      to: Settings
      as: back

- screen: Notifications
  kind: push
  scope: >
    the caregiver's channels, once for the account, because how someone wants to
    be reached does not change from one care team to the next. What they want to
    be told about belongs to each team separately
  contains:
    - >
      push, shown as the phone has it rather than as a switch the app owns, so a
      caregiver wondering why nothing arrives is told the true reason
    - a way out to the system settings when push is off
    - email, on or off
    - >
      that which reminders and alerts a team sends are chosen with that team,
      not here
  exits:
    - action: open the system settings
      to: the Settings app
      as: out
    - action: turn email on or off
      to: Notifications
      as: stays
    - action: team notification settings
      to: Team
      as: tab

- screen: Sign out?
  kind: sheet
  scope: this device
  contains:
    - >
      what leaves — Face ID switches off and the saved password leaves the
      device, which is what makes the promise elsewhere true: Face ID never
      prompts after a deliberate sign out
    - >
      what stays — the remembered email, which prefills the next sign in and
      unlocks nothing on its own
  exits:
    - action: Cancel
      to: the screen that raised it
      as: back
    - action: Sign out
      to: Landing
      as: root

- screen: Close your account
  kind: push
  scope: >
    the signed-in caregiver's account. A pushed screen rather than a row that
    opens a dialog, because it has something to say before it asks anything
  contains:
    - >
      what goes and what stays — the account goes, and every entry and journal
      note the caregiver wrote remains where it is, attributed to a former
      caregiver
    - >
      your password, because an account left open on a borrowed phone should not
      be closable by whoever picks it up
    - >
      when you are a care team's only admin, that team named and a request to
      promote someone else first — or, when you are the only one on it, a
      request to close that team first
  exits:
    - action: Close my account
      to: Close this account?
      as: sheet
    - action: Close my account, with a password that is not right
      to: Close your account, saying the password is not right
      as: stays
    - action: Close my account, after too many wrong passwords in a short time
      to: Close your account, saying to try again later
      as: stays
    - action: Close my account, when you are a care team's only admin
      to: >
        Close your account, refused with the team named, asking to promote
        someone first, or to close the team first when you are alone on it
      as: stays

- screen: Close this account?
  kind: sheet
  scope: the signed-in caregiver's account
  contains:
    - that the account will be closed
  exits:
    - action: Cancel
      to: Close your account
      as: back
    - action: Close account
      to: Landing
      as: root
```

#### Gaps in this flow

None open.

### Insights

**Deferred.** Insights is the fourth tab and the PRD defines what an insight is, but the area is out
of scope until the rest of the app matches this document. It appears on the area map, and the tab bar
reaches it, so that nothing points at a screen this document leaves unmentioned.

Two things are already owed to it and recorded elsewhere: a point on a chart has no way to open the
entry behind it, and a tracker's own screen has no route to the chart drawn from its entries. Both
are gaps under the areas that reach toward it, and both are answered here when this area is written.

#### Screens

```yaml
- screen: Insights
  kind: tab
  scope: ???
  contains:
    - ???
  exits:
    - action: ???
      to: ???
      as: ???
  open:
    - the whole area is deferred
```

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
