---
name: prd
description: Use when working on the product spec in docs/product/ — an area page (.mdx), its screen catalog (.screens.yaml), Definitions, Open questions, or the workspace (_workspace.md) — refining a workspace idea, merging one into the spec, writing or changing a definition or a screen, or recording a gap or open question.
---

# Product spec work

## Overview

The product spec is the docs site's Product section, `docs/product/`. It is the authority on what the
product is: when it and the built app disagree, the app is what changes.

| File                  | What it holds                                                          |
| --------------------- | ---------------------------------------------------------------------- |
| `index.md`            | How to read the spec, the problem, the goals, the areas, screen fields |
| `definitions.md`      | The vocabulary, one `###` heading per term                             |
| `<area>.mdx`          | One area: prose by topic, then `<Screens area="…" />`, then **Gaps**   |
| `<area>.screens.yaml` | That area's screen catalog; the page draws its diagrams from it        |
| `open-questions.md`   | Decisions with real trade-offs, numbered                               |
| `_workspace.md`       | Raw ideas, not published. Cleared as ideas merge                       |

**An idea moves in one direction: workspace → refined → checked against the spec → merged → deleted
from the workspace.** The workspace file says so itself, and it is the step most easily forgotten.

## How it is written

Every page follows the plain style in `AGENTS.md`. Trevor rejected the old PRD's dense voice because
it read as machine-written.

- Say what happens first, then why, in separate sentences.
- No figures of speech or one-liners. State the reason literally.
- Name who acts: the app, the screen, a caregiver, an admin.
- One idea per sentence. Short paragraphs. A heading per topic, and a bold lead-in ("**Pausing.**")
  for each rule inside a term or topic.
- Lists are fine where items are parallel (states, causes, what stops and what stays).
- Every rule keeps its reason. A rule with no "because" is unfinished.

For example: "The screen says the account is locked but does not say when it unlocks. The unlock
time depends on earlier attempts, so the app could show a wrong time. Showing no time is better than
showing a wrong one."

## The loop

1. **Read first.** The workspace note, and the pages it touches. The idea's neighbors decide half of
   what it should say.
2. **Pressure-test the idea against the spec** (below). Report the findings before drafting anything.
3. **Ask the refining questions**, one per message, highest-leverage first.
4. **Draft in the plain style and present it in chat.** Write no file until Trevor approves the
   draft.
5. **Merge**, then clear the merged idea out of the workspace.

## Pressure-test the idea

A workspace note is one person thinking out loud. The job is to find what it collides with. Grep
`docs/product/` for the idea's nouns, read the definitions on either side of where it would land, and
report:

- **Contradiction.** Does it conflict with something already settled? A new rule about who may do
  what is the usual offender.
- **Forced cross-references.** Which existing text must change if this lands? _Admin_'s list of what
  admins manage, _Care receiver_, and the screen catalogs are the ones that keep coming up.
- **Vocabulary drift.** Does it add a second word for something the spec already names? The
  vocabulary is deliberate (_entry_, not _event_; _care team_, not _group_). A new term needs a
  reason.
- **Altitude.** Does it reach into screens' internals, endpoints, files or data shapes? Those never
  enter the spec.
- **Unstated consequences.** Who writes it and who reads it, what happens to it when its care
  receiver or team goes away, and whether it appears in timelines, insights or notifications.
- **Reachability.** If a caregiver is meant to see it, which screen's exit gets them there? If none
  does, that is a gap, not silence.

Say plainly which findings block the merge and which should be recorded and merged anyway. Trevor
decides. Never resolve a contradiction by quietly picking a side.

## Refining questions

One per message. For a definition:

1. **Shape.** What _is_ this thing? A document, a list, a structured record?
2. **The part that cannot be prose.** What must a caregiver act on (call, tap, be reminded by) that
   has to be real fields instead of sentences?
3. **The rule that makes it trustworthy.** How does a caregiver know it is current, correct, or
   theirs to act on?

For a screen:

1. **Scope.** What is this screen about, and what reloads when that changes?
2. **What is on it.** Which goals earn a place. Name what the goals silently drop; a note that says
   "forget what we have" is not a decision to drop the things it forgot to mention.
3. **What clears it.** When does something leave the screen? A screen that only accumulates stops
   being read.

Offer concrete options with previews instead of open-ended prompts. YAGNI hard: the simplest shape
that survives the questions wins.

## What a definition is

A `###` heading in `definitions.md`, under the right group. In order:

1. **What it is**, in one sentence a caregiver would recognize: "A tracker is …".
2. **A concrete example or two** from the real domain: pills with food, the walker past the kitchen.
3. **The rules**, each with a bold lead-in and its reason.
4. **Ownership and edges.** Who may change it, and what it is deliberately not.

The groups run people and teams → coordinating care → about a care receiver → tracking care →
notifications → insights.

## What an area page is

In order:

1. **One or two sentences** naming the question the area answers, and what it is about.
2. **Prose by topic**, each under a heading, with the reasons. This is where "why" lives.
3. **`## Screens`** with `<Screens area="<area>" />`. The diagrams are drawn from the YAML; there is
   no mermaid to edit.
4. **`## Gaps {#gaps}`**: each gap a bold lead sentence, then the explanation.

Pages are edited in place; never append a new section to the end.

## What a screen catalog entry is

The fields are described on `index.md` (_How screens are described_). The rules that bite:

- Every screen is described once, in one area. Names are unique across the app; other areas' exits
  point at them by name.
- Every exit has exactly one destination. A choice between two is two exits with different `when`s.
- Put conditions in `when`, not in `action`. Keep `action` short, because the area map uses it.
- `to` starts with the screen's name; anything after a comma is detail.
- An unanswered question is `???` in the entry plus an `open:` line, and a bullet under the page's
  Gaps.
- In a list item, avoid `: ` (it makes YAML read a mapping). Use `>` for an item that needs a colon.
- Run `python3 scripts/check-screens.py` after any change. It fails on an unknown destination, an
  unreachable screen, a dead end, or a screen described twice.

## Merging

- **Placement.** Put it where it reads in sequence, not at the end.
- **Update every cross-reference** the pressure-test turned up, in the same pass.
- **Give unresolved things a home.** A hole in one area becomes a bullet under that page's Gaps. A
  decision with real trade-offs becomes a numbered entry on `open-questions.md`, saying what is
  likely and what is still open.
- **Rewrite the gaps the change resolves.** A merge that answers a gap narrows, rewords or deletes
  that bullet in the same pass. A gap left standing next to the text that answers it is worse than
  no gap.
- **Update citations.** Feature files cite `# Spec: <page> → <heading>`. A renamed heading means
  updating the citations that point at it.
- **Clear the workspace** of the merged idea, leaving the file and its headings intact.
- **Run** `pnpm exec prettier --write docs/product`, `python3 scripts/check-screens.py` and
  `python3 scripts/check-docs.py`.
- **Never commit** unless asked.

## Quick reference

| Situation                          | Where it goes                                    |
| ---------------------------------- | ------------------------------------------------ |
| A new concept the product needs    | A definition, placed in its group                |
| A path nobody has thought through  | A bullet under that area page's Gaps             |
| A decision with real trade-offs    | A numbered entry on `open-questions.md`          |
| Screen internals, endpoints, files | Nowhere: below the spec's altitude               |
| An idea that survived the merge    | Deleted from `_workspace.md`                     |
| A screen's contents and exits      | Its entry in `<area>.screens.yaml`, edited there |

## Common mistakes

- Drafting before pressure-testing, so a cross-reference surfaces after the merge.
- Writing in the old dense voice: figures of speech, one-liners, reasons implied instead of stated.
- Dropping the reason, leaving a rule with no "because".
- Merging and leaving the idea in the workspace.
- Leaving a gap bullet standing after the merge answered it.
- Changing a screen's name without updating every exit that points at it.
- Resolving an ambiguity silently instead of naming it and asking.
