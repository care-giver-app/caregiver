# AGENTS.md — CareToSher

Orientation for working in this repo, for people and coding agents alike (Claude Code reads it
through `CLAUDE.md`). **Read "How we work" before doing anything else** — it governs
what may be built and when.

## What this is

A multi-tenant family care-tracking app. AWS-native, iOS-first. Trevor's family uses it in
production today, on a small subset of what the product is meant to be. Trevor is the only person
working on it, and is a software developer rather than a designer.

The app is being reshaped, one area at a time, to match the product spec (below).

## How we work

**The product spec is the only document that describes the product.** It is moving from
`docs/PRD.md` into the docs site's Product section, `docs/product/`, one area at a time (ADR 0014).
An area that has moved lives only on its page there, and its PRD section is a link to it. Together
they are the spec. When the spec and the app disagree, the app is what changes. There are no other
specs. The ones that existed were deleted rather than maintained, because nobody kept them current
and they still read as authoritative. Do not create new ones. `docs/PRDWorkspace.md` stages raw
ideas until they are merged into the spec. **Use the `prd` skill** (`.claude/skills/prd/`) whenever
you touch any of them.

**Product pages are written plainly.** Say what happens, then why, in separate sentences. No figures
of speech or one-liners; state the reason literally. Name who acts (the app, the screen, a
caregiver, an admin). One idea per sentence, short paragraphs, a heading per topic.

Work moves through gates. **Never begin a gate before the one before it is approved.**

Two whole-app passes come first, in this order:

1. **Screen catalog** — every screen in the app: its scope, its contents, and every exit with its
   destination and whether it is a sheet or a push. It lives in each area's
   `docs/product/<area>.screens.yaml`, or in its `## UX flows` section of `docs/PRD.md` until that
   area moves. Reviewed one area at a time.
2. **Data model** — the target entities: what exists, what each holds, what owns what, and what
   changes to live production data cost. Gates every endpoint change that follows.

Then each area runs this loop, each step gated on the one before it:

**Figma** → **endpoints** → **build and ship**

Area order: **Getting in → Trackers → Home → Team → Settings.** Trackers precedes Home because
Home's needs-attention section is defined in terms of tracker state. **Insights is deferred** and
out of scope until Trevor pulls it back in; it gets a named placeholder so no flow dangles.

### Rules that bind this work

- **Approved means merged to `main`.** Not "Trevor said it looks good in chat" — a gate advances
  when its PR is merged and the ledger below is updated in the same commit.
- **Never resolve an ambiguity silently.** A screen with an unanswered question gets `??? (open
gap)` in its catalog entry and a bullet in that flow's _Gaps in this flow_. Guessing something
  plausible and writing it in the PRD's confident voice is the failure mode this process exists to
  stop.
- **If implementation contradicts the PRD, stop and propose a PRD change.** Do not fix it in code
  and mention it afterward. That inversion is how the app got fragile.
- **Figma review needs no screenshots.** Give Trevor the file key, page, section, and node IDs; he
  reviews in Figma and approves in chat.
- **Never implement past the current gate**, however obvious the next step looks.
- **Run `python3 scripts/check-screens.py` after touching a screen catalogue.** It reads
  `docs/product/*.screens.yaml` and the ```yaml fences left in `docs/PRD.md` as one set, and fails on
  an exit naming a screen that does not exist, a screen nothing reaches, a screen with no way out,
  or a screen described twice. CI runs it.
- **Branch off `main`, open PRs, never merge.** Trevor merges — merging to `main` deploys to prod,
  where his family is.
- **Docs move with the code.** A PR that changes behavior, an endpoint, a screen, the
  infrastructure, an alarm or a log line people search for updates the matching page of the docs
  site (`docs/architecture/`, `docs/api/`, `docs/support/`) in the same PR. Before opening the PR,
  reread those pages against the change and fix anything now wrong. The API reference is drawn from
  the contract and needs no edit. Run `python3 scripts/check-docs.py`.
- **Feature files test the spec; they never define it.** Each area's Build gate adds Gherkin
  scenarios under `api/features/<area>/` for what the spec says a caregiver can see, each citing the
  section it checks (`# Spec: Definitions → Entry` for a moved page, `# PRD: …` for an area still in
  the PRD). When a scenario and the spec disagree, the spec wins and the scenario is fixed. Mechanics a caregiver cannot see — races, clocks, DynamoDB limits, logging — stay in Go
  tests.

### Where we are

Update this table in the same commit that advances a gate. `—` not started · `draft` presented,
awaiting approval · `approved` merged to `main`.

| Area       | Screen catalog | Figma UI | Endpoints | Built    |
| ---------- | -------------- | -------- | --------- | -------- |
| Getting in | approved       | approved | approved  | approved |
| Trackers   | approved       | approved | approved  | approved |
| Home       | approved       | approved | approved  | approved |
| Team       | approved       | approved | approved  | approved |
| Settings   | approved       | approved | approved  | approved |
| Insights   | deferred       | deferred | deferred  | —        |

**Data model pass:** approved — `docs/decisions/0012-target-data-model.md` (gates every Endpoints cell above)

## Layout & modules

| Path                                      | What                                                                                              |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `docs/product/`                           | **The product.** One page per area, each with its `<area>.screens.yaml` screen catalogue.         |
| `docs/PRD.md`                             | The areas of the product not yet moved into `docs/product/`.                                      |
| `docs/PRDWorkspace.md`                    | Staging area for raw ideas, cleared as they merge into the spec.                                  |
| `docs/` (site)                            | The docs site (Docusaurus, ADR 0014), published to GitHub Pages from `main`.                      |
| `docs/architecture/`, `docs/api/`         | How each piece works; the API reference is drawn from the contract at build time.                 |
| `docs/support/`                           | Prod support: alarms, logs, errors, deploy and rollback.                                          |
| `docs/decisions/`                         | Architecture decision records. Still live; new ones copy `_template.md`.                          |
| `docs/TECH_DEBT.md`                       | Known deferred items.                                                                             |
| `shared/openapi/openapi.yaml`             | **Contract source of truth** (OpenAPI 3). Everything else is generated from it.                   |
| `shared/go-common/`                       | Go module: `v1/domain` (entities), `v1/store` (DynamoDB repos), `flags`. Pinned **Go 1.23.7**.    |
| `shared/types-go/`                        | Generated Go types (Go 1.24.3). Do not hand-edit `*.gen.go`.                                      |
| `shared/types-swift/`, `shared/types-ts/` | Generated Swift / TS clients.                                                                     |
| `api/`                                    | Go Lambda HTTP API. `cmd/lambda/mux.go` wires routes; `internal/v1` holds the handlers.           |
| `api/features/`                           | Gherkin acceptance scenarios per area, run in-process by `go test` and against dev by `make`.     |
| `services/`                               | Async/scheduled Lambdas. Empty for now.                                                           |
| `infra/`                                  | AWS CDK (TypeScript). `lib/{shared,api,observability,billing}-stack.ts`, `bin/app.ts`.            |
| `ios/`                                    | The iOS client. `ios/design-system.md` catalogs existing components; `ios/fixtures.md` is the one |
|                                           | canonical persona/roster/tracker set — bind every Figma frame and SwiftUI preview to it.          |
| `web/`                                    | `web/site/`: static pages for caretosher.com (privacy, terms, support), served by `WebStack`.     |
|                                           | The web client is not started; when it is, it must keep those three URLs.                         |

Go module paths are all `github.com/care-giver-app/caregiver/...`. `api` has a `replace` for
`go-common`.

## Conventions & gotchas (the things that bite)

- **Go version is pinned at 1.23.7** for `go-common` and `api`. **Do NOT run `go get …@latest`** — it
  bumped a `go` directive to 1.25 once and broke CI. `testcontainers-go` is pinned to `v0.35.0` to
  hold the line. CI runs Go **1.24**; `types-go` is **1.24.3**.
- **OpenAPI → codegen.** After editing `shared/openapi/openapi.yaml`, regenerate:
  `cd shared/types-go && make codegen`. CI has a **codegen-drift check** that fails if anything
  differs — commit the regenerated files.
- **Pre-commit hooks (lefthook):** Prettier `--check` on staged TS/JSON/MD/YAML (run
  `pnpm exec prettier --write` first), commitlint (**Conventional Commits, lowercase subject start**),
  and an openapi-codegen hook.
- **Tests need Docker** (testcontainers + `amazon/dynamodb-local:2.5.2`) for the Go suites.
- Default region `us-east-2` (billing `us-east-1`). PR → `deploy-dev`; `main` → **prod**.

## iOS app (`ios/`)

Native SwiftUI (iOS 17+), generated from `ios/project.yml` via **XcodeGen** (the `.xcodeproj` is
gitignored — run `xcodegen generate` after pulling or editing `project.yml`). Consumes the generated
`CaregiverAPI` Swift client + **Amplify** (Cognito auth), sending the Cognito **ID token** via a
client middleware. A path-gated **macOS CI job** builds + tests on PRs touching `ios/**`.
**Gotchas:** every `xcodebuild` needs `-skipPackagePluginValidation`; the API base URL is injected
per-stage from `Config/{Dev,Prod}.xcconfig` → Info.plist (`API_BASE_URL`).

## Domain model as built

The target model of `docs/decisions/0012-target-data-model.md`, served under `/v1` (ADR 0013). The
pre-cutover API, packages and tables have been removed.

A **team** (`team_id`) is the tenant. A `User` (keyed by Cognito `sub`) joins teams through
`Membership(role: admin|caregiver)`. A team owns **receivers**; a receiver owns **trackers**, care
instructions, coverage schedules and assignments; a tracker owns **schedules** and **entries**.
Tables: `caregiver-{stage}-v1-{entity}` (`infra/lib/shared-stack.ts`, `v1TableSpecs`). Code:
`shared/go-common/v1/{domain,store,generate}` and `api/internal/v1`. Authz is structural:
`requireTeamRole` (`api/internal/v1/access.go`) checks the caller's membership in the team taken
from the row being read or written, never from the request.

- **Identity is JIT-provisioned** in `api/internal/v1/auth.go` from verified JWT claims. **Clients
  must send the Cognito _ID token_** (it carries `email`/`name`). The pool uses email as the
  username.
- **Invites** are discovered in-app (`GET /v1/me/invitations`) or redeemed by code
  (`POST /v1/invitations/redeem`). No outbound email.

## Commands

```bash
# Go (Docker required for store/handler tests)
cd shared/go-common && go test ./...
cd api && go test ./...
make -C api smoke-dev                     # the api/features scenarios against api-dev (needs AWS creds)

# Regenerate types after a contract change
cd shared/types-go && make codegen

# Docs site
pnpm --filter @caregiver/docs start                           # live preview at localhost:3000
pnpm --filter @caregiver/docs build && python3 scripts/check-docs.py

# Infra
cd infra && pnpm test
cd infra && pnpm exec cdk synth --context stage=dev          # prod needs CAREGIVER_ALERT_EMAIL set

# iOS (Xcode 26+, XcodeGen). project.yml is the source of truth — never hand-edit the .xcodeproj.
cd ios && xcodegen generate && open Caregiver.xcodeproj      # to work in Xcode
cd ios && xcodegen generate && xcodebuild test \
  -scheme Caregiver -destination 'platform=iOS Simulator,name=iPhone 17' \
  -skipPackagePluginValidation                               # CLI build + test
```
