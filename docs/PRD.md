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

Team answers who is involved in this care: which care teams a caregiver belongs to, which care
receivers each one looks after, and who else is helping look after them. It is scoped to the
caregiver rather than to a care receiver — switching receivers reloads Home and Trackers and leaves
Team exactly as it was, because Team is the screen a receiver is switched on.

There is no active care team. A care receiver belongs to exactly one team, so choosing a receiver
already chooses a team, and a second thing to be "in" would only be a second thing to get wrong — a
caregiver reading Michele's Home while the app believes them to be in another family is a state
nothing on screen could explain. Home names the receiver and their team together in its header,
where the team is simply the one that receiver belongs to.

Switching happens only here. A sheet on Home that changes the receiver and a tab that changes the
receiver are two doors onto one decision, and when only one of them can also say what a care team is
— who else is on it, who is being cared for, what is waiting to be accepted — that is the one that
should stay. The cost is honest and small: switching receivers takes a trip to another tab rather
than a pull on the header, and a caregiver who switches often is a caregiver on more than one team,
which is exactly who needs the rest of this screen. Home's header leads to the care receiver rather
than here, because tapping a person's name asks about that person and the tab bar is already the way
to their team.

Reading the roster is not an admin privilege. Every caregiver sees who else is on their team and what
role each of them holds, because deciding whether to hand a problem to someone means knowing who is
there — and a team where only admins can see who the team is coordinates by asking.

A care team always has an admin. Nothing anyone does may leave one without: the last admin cannot
demote themselves, cannot leave, and cannot close their account, and each attempt is refused with the
same answer — promote someone first. A team with no admin can never invite a caregiver, add a
receiver, or make a tracker again, and nothing inside the app can undo it.

Leaving takes away the access, not the record. A caregiver who leaves a team, or is removed from one,
keeps nothing and loses nothing: every entry and journal note they wrote stays where it is, under
their name, exactly as it does when a caregiver closes their account. The assignments still ahead
of them go with them, and one they are partway through ends when they do, for the same reason.

**The teams you belong to.** Every care team, its care receivers, and the way into a new one.

Tapping a receiver opens them, because tapping a person's name asks about that person — the same
reason Home's header leads to the care receiver rather than here. Switching is a button of its own
on the row: **Switch** makes that receiver the active one and leaves the caregiver where they are,
with **Active** moving to that row, because Team is where a caregiver weighing their receivers
already is, and sending them away would only make them come back to switch again. Home's own stack
goes back to its top at the same moment, so the Home tab never shows one receiver's screens under
another's name. The active receiver's row says **Active** where the button would be, rather than
offering a switch that would do nothing — and that label is the only place outside Home that says
whose Home the caregiver is looking at. Adding a receiver makes them active and lands on their Home,
because a receiver added a moment ago is the one a caregiver means to set up next, and a new
receiver with no trackers is met by the Trackers list offering the first, which is where that story
already continues. Creating a care team stays on Team instead: a team made a moment ago has no
receivers and no caregivers but the one who made it, so there is nothing to land on yet, and the row
it becomes is the thing to act on next.

Invitations waiting for a caregiver's address appear here whatever teams they already belong to, and
an invite code is pasted here rather than only at the door. Being invited to a second team is the
ordinary case for anyone who helps two families, and an app that offers an invitation only to people
with nowhere to be tells the second family to work it out themselves.

A caregiver who leaves their last care team stays on Team, which says they are on no care team and
offers the same ways in that Join a care team does: any invitation waiting for them, an invite code
to paste, and a team of their own. They are already standing on the screen that does this, and
sending them elsewhere would only be a second screen saying the same thing. Home, until then, says
only that they are on no care team and that Team has the ways into one, because it has no receiver
to show and nothing of its own to offer. The next launch takes
them to Join a care team, as it would anyone with no team.

**One care team.** Who is on it, who has been asked, and what it tells you about.

Creating an invitation ends on the team rather than anywhere new, because the invitation is now a row
in the pending list with its code beside it, and copying that code is the next thing the admin does.
The code stays copyable for as long as the invitation goes unused, so an admin who sent it to the
wrong place can send it again without asking anyone to start over.

The actions on a caregiver sit on that caregiver's row, since every one of them is about a
particular person and a screen-level Manage button would make an admin say who twice. A caregiver
acting on their own row is offered leaving and nothing else — the roster is the team's business and
your own membership is yours. The last caregiver on a team is offered closing it instead, since
nobody is left to hand it to and telling them to make someone else an admin would be advice they
cannot take. What the last admin is refused, they are refused here, with the reason rather than a
greyed-out row, because a control that is simply dead teaches nothing.

**Team notification settings** is where this team's reminders and alerts are chosen. Settings holds
the channels — push, email, or neither, once for the account — and this holds the subject matter,
team by team, because how someone wants to be reached does not change from one family to the next
and how involved they are does.

**One care receiver.** Everything about the person that is not an entry.

Care receiver is reached two ways — a receiver's row here, and Home's header, which is where a
caregiver already is when they need it. It is where the standing knowledge about a person lives, and
it is one screen rather than three because a caregiver who needs it needs all of it: what the
instructions say, who to call, and who is meant to be there. The instructions carry who last changed
them and when right on the screen, so a caregiver reading at 2am can tell standing orders from
something written a year ago. Emergency contacts are rows with a phone number that dials, not a
paragraph to read a number out of. Every caregiver reads all of it; only admins change any of it.

A receiver added five minutes ago has none of this yet, and neither does one whose team coordinates
informally. Each part says so in one line (no instructions yet, no emergency contacts yet, nobody
assigned) and offers an admin the way to add one, while a caregiver sees the line alone. A blank
space would read as a screen that failed to load, and a team that keeps no roster should see that it
keeps none rather than nothing at all.

Coverage sits here rather than on a screen of its own. A roster is a short thing — a handful of
assignments and the one or two rules behind them — and the caregiver who opens a receiver to find
out who is meant to be there is the same one who wanted to know how to look after them. Splitting
the two would cost a tap and buy nothing.

Both kinds are made here, in two labelled groups: a one-off **assignment** for the Thursday somebody
is covering, and a **coverage schedule** for the Tuesday somebody always has. They stay apart
because a rotation and a favour are different things — covering one Tuesday for someone should not
rewrite the routine — so opening a single assignment offers handing it to another caregiver or
removing it, and leaves the rule that generated it exactly as it was. A rule can be removed as well,
and that one asks first, because it takes every assignment it made that is still ahead — where
dropping a single Thursday loses nothing but that Thursday. The Tuesdays already past stay either
way: they say who was responsible, and this week's decision does not get to rewrite that.

Care team and Care receiver are pushed screens, as is Team notification settings. Add care receiver,
Create a care team, Invite a caregiver, the caregiver actions, Edit care receiver, Edit care
instructions, Emergency contacts, an assignment, a coverage schedule, the removal confirmation, and
the leave confirmation are all sheets. Two things stay put rather than navigating: calling a contact hands off to the phone,
and accepting an invitation turns that row into a care team on the list already in front of the
caregiver.

#### Screens

```yaml
- screen: Team
  kind: tab
  scope: >
    the caregiver, not a care receiver. Switching receivers reloads Home and
    Trackers and leaves Team exactly as it was, because Team is the screen a
    receiver is switched on
  contains:
    - each care team the caregiver belongs to, and their role in it
    - >
      each team's care receivers, archived ones aside, with the active one
      marked Active and every other one offering Switch
    - invitations waiting for your email, each with its team and who invited you
    - paste an invite code
    - create a care team
  exits:
    - action: a care receiver
      to: Care receiver
      as: push
    - action: Switch, on a care receiver's row
      when: that receiver is not the active one
      to: >
        Team, with that receiver now active and marked Active, and Home's stack
        back at its top
      as: stays
    - action: a care team
      to: Care team
      as: push
    - action: Add care receiver
      admin: true
      to: Add care receiver
      as: sheet
    - action: Create a care team
      to: Create a care team
      as: sheet
    - action: Accept an invitation
      to: Team, with that care team now a row on the list
      as: stays
    - action: paste a valid invite code
      to: Team, with that care team now a row on the list
      as: stays
    - action: paste a code that is invalid, expired, or already used
      to: Team, saying only that the code is no longer valid
      as: stays
    - action: accept or paste a code for a care team you already belong to
      to: Team, refused because you are already a member
      as: stays
  empty: >
    the caregiver belongs to no care team — Team says so, and offers any
    invitation waiting for them, an invite code to paste, and creating a care
    team

- screen: Create a care team
  kind: sheet
  scope: a new care team, whose creator becomes its first admin
  contains:
    - care team name
  exits:
    - action: Create team
      to: Team, with the new team a row on the list
      as: back
    - action: Cancel
      to: Team
      as: back

- screen: Add care receiver
  kind: sheet
  scope: >
    one care team; admins only. Raised from Team, or from Home when the team has
    no care receivers yet
  contains:
    - name
    - time zone
  exits:
    - action: Add receiver
      to: Home, with the new receiver active
      as: root
    - action: Cancel
      to: the screen that raised it
      as: back

- screen: Care team
  kind: push
  scope: one care team
  contains:
    - its name
    - >
      its caregivers and the role each of them holds, readable by every
      caregiver rather than admins alone
    - pending invitations, each with its invite code to copy — admins only
    - team notification settings
    - the team's archived care receivers, in a group of their own
    - >
      leave this care team — or, for the last caregiver on it, close this care
      team
  exits:
    - action: Invite a caregiver
      admin: true
      to: Invite a caregiver
      as: sheet
    - action: copy an invite code
      admin: true
      to: Care team
      as: stays
    - action: a caregiver's row
      admin: true
      to: A caregiver
      as: sheet
    - action: your own row
      to: Leave this care team?
      as: sheet
    - action: your own row, when you are the last caregiver on it
      to: Close this care team?
      as: sheet
    - action: Team notification settings
      to: Team notification settings
      as: push
    - action: Leave this care team
      to: Leave this care team?
      as: sheet
    - action: Leave this care team, when you are the team's only admin
      to: Care team, refused with the reason rather than a greyed-out row
      as: stays
    - action: an archived care receiver
      to: Care receiver
      as: push
    - action: Close this care team
      when: you are the last caregiver on it
      to: Close this care team?
      as: sheet
  open:
    - >
      a pending invitation can be copied but not withdrawn or amended, and the
      two-week expiry is the only thing that ends it

- screen: Invite a caregiver
  kind: sheet
  scope: one care team; admins only
  contains:
    - email address
    - >
      once created, the invite code to copy, since the app sends no email on the
      admin's behalf
  exits:
    - action: Create invitation
      to: Care team, with the invitation now in the pending list
      as: back
    - action: Create invitation
      when: the address already belongs to someone on this care team
      to: Invite a caregiver, refused because they are already a member
      as: stays
    - action: Cancel
      to: Care team
      as: back

- screen: A caregiver
  kind: sheet
  scope: >
    one caregiver's membership of one care team; admins only. The actions sit on
    that caregiver's row rather than behind a screen-level button, so an admin
    never has to say who twice
  contains:
    - their name and the role they hold
    - make admin
    - make caregiver
    - remove from this care team
  exits:
    - action: make admin, make caregiver, or remove
      admin: true
      to: Care team
      as: back
    - action: demote or remove the team's only admin
      admin: true
      to: A caregiver, refused with the reason
      as: stays
  open:
    - >
      what a caregiver who has left, or been removed, looks like on the roster —
      whether the team can still see who they were, and whether they read as a
      former caregiver here as they do on their entries

- screen: Team notification settings
  kind: push
  scope: >
    one care team, for the signed-in caregiver. The subject matter only —
    Settings holds the channels, once for the account
  contains:
    - >
      which kinds of reminder and alert this team should send you — chosen by
      kind for the whole team, not tracker by tracker
  exits:
    - action: turn a reminder or an alert on or off
      to: Team notification settings
      as: stays

- screen: Leave this care team?
  kind: sheet
  scope: the signed-in caregiver's membership of one care team
  contains:
    - >
      what you lose — the access, and nothing else
    - >
      what stays — every entry and journal note you wrote, where it is, under
      your name
  exits:
    - action: Cancel
      to: Care team
      as: back
    - action: Leave
      to: Team
      as: back

- screen: Close this care team?
  kind: sheet
  scope: one care team, closed by the last caregiver on it
  contains:
    - >
      what goes — the team, which nobody can reach any longer, its receivers
      with it
    - >
      what stays — everything recorded in it, kept rather than erased, which
      only support can do on request
  exits:
    - action: Cancel
      to: Care team
      as: back
    - action: Close team
      to: Team
      as: back

- screen: Care receiver
  kind: push
  scope: >
    one care receiver. Reached two ways — their row in Team, and Home's header.
    One screen rather than three, because a caregiver who needs it needs all of
    it: what the instructions say, who to call, and who is meant to be there
  contains:
    - their name, time zone, and care team
    - >
      the care instructions, one free-form document, with who last changed them
      and when, so a caregiver reading at 2am can tell standing orders from
      something written a year ago
    - >
      emergency contacts, each a name, a relationship, and a phone number, in
      the order the admin set, as rows that dial rather than a paragraph to read
      a number out of
    - who is on duty
    - the assignments ahead
    - the coverage schedules behind them, in a separate labelled group
    - >
      when archived, all of it unchanged but read-only, with a way for an admin
      to restore them
  exits:
    - action: call an emergency contact
      to: the phone
      as: out
    - action: Archive
      admin: true
      when: the receiver is not archived
      to: Archive this care receiver?
      as: sheet
    - action: Restore
      admin: true
      when: the receiver is archived
      to: Care receiver, no longer archived
      as: stays
    - action: Edit
      admin: true
      to: Edit care receiver
      as: sheet
    - action: Edit, on the care instructions
      admin: true
      to: Edit care instructions
      as: sheet
    - action: Edit, on the emergency contacts
      admin: true
      to: Emergency contacts
      as: sheet
    - action: an assignment, or add one
      admin: true
      to: An assignment
      as: sheet
    - action: a coverage schedule, or add one
      admin: true
      to: A coverage schedule
      as: sheet
  empty:
    - >
      no care instructions have been written — one line saying so, with a way
      to write them for an admin
    - >
      no emergency contacts — one line saying so, with a way to add one for an
      admin
    - >
      no assignments and no coverage schedules, which is every team that
      coordinates informally — one line saying nobody is assigned, with a way to
      add either for an admin
  open:
    - >
      nothing shows the time nobody is covering. The screen lists the
      assignments that exist rather than the hours that have none, so no screen
      answers "is Thursday covered?" for a Thursday nobody has filled

- screen: Archive this care receiver?
  kind: sheet
  scope: one care receiver; admins only
  contains:
    - >
      what stops — Home, the switcher and Quick log no longer show them, their
      schedules stop, and nothing about them reminds or alerts anyone
    - >
      what stays — everything recorded about them, readable from Team, and the
      way back, since an admin can restore them
  exits:
    - action: Cancel
      to: Care receiver
      as: back
    - action: Archive
      to: Care receiver, now archived
      as: back

- screen: Edit care receiver
  kind: sheet
  scope: one care receiver; admins only
  contains:
    - name
    - >
      time zone — changing it keeps the receiver's routines at their wall-clock
      times and shifts them along
  exits:
    - action: Save
      to: Care receiver
      as: back
    - action: Cancel
      to: Care receiver
      as: back
  open:
    - >
      what becomes of care still ahead that the new time zone puts in the past —
      today's 8:00 dose, moved to 8:00 in a zone where it is already 11:00, reads
      at once as unrecorded

- screen: Edit care instructions
  kind: sheet
  scope: one care receiver's instructions; admins only
  contains:
    - >
      one free-form document, written in the admin's own words — no list, no
      categories, no fields
  exits:
    - action: Save
      to: Care receiver, recording who changed it and when
      as: back
    - action: Cancel
      to: Care receiver
      as: back

- screen: Emergency contacts
  kind: sheet
  scope: one care receiver's contacts; admins only
  contains:
    - each contact's name, relationship, and phone number
    - the order they appear in
    - add a contact, and remove one
  exits:
    - action: Save
      to: Care receiver
      as: back
    - action: Cancel
      to: Care receiver
      as: back

- screen: An assignment
  kind: sheet
  scope: >
    one span of time during which one named caregiver is responsible for this
    care receiver; admins only. A coordination signal, never a permission
    boundary
  contains:
    - the caregiver
    - when it runs
    - hand it to someone else
    - remove it
  exits:
    - action: Save, hand to someone else, or remove
      admin: true
      to: Care receiver, with the rule that generated it untouched
      as: back
    - action: Cancel
      to: Care receiver
      as: back

- screen: A coverage schedule
  kind: sheet
  scope: >
    one recurring rule that generates assignments for this care receiver;
    admins only
  contains:
    - the caregiver
    - the days and the hours
    - when it ends, if it ends
    - remove it, which asks first
  exits:
    - action: Save
      to: Care receiver
      as: back
    - action: Cancel
      to: Care receiver
      as: back
    - action: Remove
      to: Remove this coverage schedule?
      as: sheet

- screen: Remove this coverage schedule?
  kind: sheet
  scope: one recurring rule on one care receiver
  contains:
    - what goes — the rule, and every assignment it made that is still ahead
    - >
      what stays — every assignment for a day already past, still saying who was
      responsible for it
  exits:
    - action: Cancel
      to: A coverage schedule
      as: back
    - action: Remove
      to: Care receiver
      as: back
```

#### Gaps in this flow

- **A pending invitation can be copied but not withdrawn or changed.** An admin who invited the
  wrong address has no way to cancel or amend it, and the two-week expiry is the only thing that
  ends it. This is also what leaves a spent invitation on screen: two invitations sent to one
  person, one accepted, and the other stays in both their waiting list and the team's pending list,
  refusing politely, until it expires.
- **Nothing shows the time nobody is covering.** Assignments exist so that uncovered time is
  something a team can see rather than discover afterward, but the care receiver lists the
  assignments that exist rather than the hours that have none. No screen answers "is Thursday
  covered?" for a Thursday nobody has filled.
- **What a former teammate looks like on the roster is undescribed.** Entries keep the name of a
  caregiver who left, the way they keep the name of one who closed their account, but nothing says
  whether the team can still see who that was, or whether they read as a former caregiver here too.
- **What a time-zone change does to care it moves into the past is unstated.** Changing a care
  receiver's time zone keeps their routines at their wall-clock times, so a move east can put
  something still ahead behind the clock: today's 8:00 dose, moved to 8:00 in a zone where it is
  already 11:00. Nothing says whether that care becomes unrecorded at once and needs attention, or
  whether it should be dropped the way a new schedule skips a time already past.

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
