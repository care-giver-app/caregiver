# Tech debt & deferred follow-ups

Known, deliberately-deferred items. Each was evaluated and judged safe to defer at current
(single-family) scale. Revisit before opening the product to more tenants or when the noted trigger
applies.

## From the B1 code review (2026-06-11)

These surfaced in the B1 review; the security/correctness-critical findings were fixed in the B1 PR.
The following were deferred (family-scale-safe today):

- **`BatchGet` ignores `UnprocessedKeys` + the 100-key limit** — `CareGroupStore.BatchGet`
  (`shared/go-common/store/caregroup.go`) and `UserStore.BatchGet` (`shared/go-common/store/user.go`).
  Used by `GET /me`, `GET /invitations/mine`, and `GET /care-groups/{id}/members`. Under DynamoDB
  throttling or >100 ids, dropped keys silently become empty group/member names. _Fix:_ batch in
  ≤100-key chunks and retry `UnprocessedKeys`. _Trigger:_ users belonging to many groups, large
  care-group rosters, or throttling.
- **`queryPending` has no pagination** — `shared/go-common/store/invitation.go`
  (`ListPendingByEmail`/`ListPendingByGroup`). `status='pending'` is a post-read `FilterExpression`,
  so pending invites past the first 1 MB Query page are missed (affects the duplicate-pending guard
  and `GET /invitations/mine`). _Fix:_ paginate on `LastEvaluatedKey`. _Trigger:_ an email/group
  accumulating many accepted/revoked invitation rows.
- **Duplicate-pending invite is a GSI TOCTOU race** — `api/internal/handlers/caregroups.go`
  (`CreateInvitation`). Concurrent requests can both pass the check-then-create against the
  eventually-consistent `email-index`. Largely defused by the membership-overwrite guard already
  shipped (a duplicate pending invite is low-harm now). _Fix:_ deterministic invite key or a
  conditional write keyed on `(email, care_group_id)`.
- **Authed-route list is duplicated** — `infra/lib/api-stack.ts` (`authedRoutes`) and
  `api/cmd/lambda/mux.go` (`authn.Wrap` registrations) list the same routes with nothing keeping them
  in sync. _Fix:_ route sensitive handlers through one wrapped sub-mux and assert parity, or generate
  one list from the other.
- **Copy-pasted store get/query blocks (partially paid down in B3a)** — B3a added generic
  `getItem[T]`/`queryItems[T]` + a cursor codec in `shared/go-common/store/store.go`, and the new
  receiver/tracker/event stores consume them. The **four B1 stores** (user, care-group, membership,
  invitation) were **not** retrofitted onto the helpers and still hand-roll `GetItem`/`Query`. _Fix:_
  migrate them to the generics (and apply the missing-pagination fix above in the same pass).

## Contract / platform notes

- **Clients must send the Cognito _ID token_, not the access token.** The auth middleware reads
  `email` and `name` from the JWT claims (needed for invite matching and `/me`), and Cognito **access
  tokens do not carry those** — only the **ID token** does. The HTTP API JWT authorizer accepts it
  (`aud` = the app client id). The iOS client (C1) and the runbook should state this explicitly.
- **Cognito pool uses email as the username.** `signInAliases: { email: true }` ⇒
  `UsernameAttributes: [email]`, so `admin-create-user` etc. must pass the email as `--username`.
- **Tracker `kind` is no longer a product concept — remove it from the contract.** `TrackerKind`
  (`measurement` / `event` / the reserved `scheduled`) is set on every tracker in
  `shared/go-common/domain/care.go` and exposed through `shared/openapi/openapi.yaml`, but the PRD
  (`docs/PRD.md`) defines a tracker with no kind at all: charts follow from field type (numbers plot
  values over time, choices and yes/no plot frequency). _Fix:_ drop `kind` from the contract, the
  domain, the templates catalog, and the iOS tracker card, then regenerate types. _Trigger:_ the next
  contract change that touches `Tracker` — batch it there rather than spending a codegen cycle alone.
- **Repo Go-version pinning.** `shared/go-common` is pinned to `go 1.23.7`, held there by pinning
  `testcontainers-go@v0.35.0` plus several transitive deps (smithy-go, otel, klauspost/compress).
  Renovate may try to bump these and re-raise the `go` directive. The clean fix is to standardize the
  whole repo on **Go 1.24** (CI already uses 1.24; `shared/types-go` is already `go 1.24.3`), which
  lets `go-common` use current testcontainers without the pins.

## Operational

- A few **orphaned care-group rows** remain in the **dev** DynamoDB tables from the B1 deploy smoke
  (the Cognito test users were deleted; their care groups/memberships were not). Dev-only test data —
  safe to ignore or sweep.

## Found during the screen-catalogue pass (2026-09-03)

- **`CLAUDE.md` may be wrong about the iOS toolchain.** It says Xcode 26+ and an iPhone 17
  simulator; the CI job builds with **Xcode 16.4** against an **iPhone 16 Pro**. Local dev and CI may
  legitimately differ — `ios/README.md` says CI resolves the simulator name dynamically — but one of
  the two is stale and nobody has checked which.
- **`role` is still required on invitations in the contract.** The PRD no longer has admin-role
  invitations: every invitation joins as a caregiver, and admins are made by promotion. But `role`
  remains `required` on `Invitation`, `PendingInvitation`, and `AcceptInvitationResponse` in
  `shared/openapi/openapi.yaml`, and the API still enforces the email-match rule for admin invites.
  Whether the field comes off the schema belongs to the **data model pass** — recorded here so it is
  not discovered mid-build.

## Found during the Getting in build (2026-11-05)

- **One admin role for every CI run, dev and prod alike** — `CaregiverGitHubDeploy` (defined outside
  this repo) has `AdministratorAccess`, and its trust policy accepts any ref of
  `care-giver-app/caregiver-v2`. PR deploys to dev, the dev smoke tests, and `cd-main`'s prod deploy
  all assume it, so code on any PR branch runs with credentials that can change prod. _Fix:_ split
  into a dev role (trusted for `pull_request`) and a prod role trusted only for `ref:refs/heads/main`,
  each scoped to the CDK bootstrap roles it needs; give the smoke step its own dev-only role (Cognito
  admin on the dev pool, the `caregiver-dev-v1-*` tables, read on dev stack outputs). _Trigger:_
  before anyone else gets push access, or before the product opens to more tenants.
- **v1 `ListPendingByEmail` reads one Query page** — `shared/go-common/v1/store/invitation.go`. Same
  shape as the B1 `queryPending` item above: `status='pending'` is a post-read filter, so pending
  invitations past the first 1 MB page are missed. _Fix:_ paginate on `LastEvaluatedKey`. _Trigger:_
  an email accumulating many accepted/revoked invitations.
- **Feature flags are all-or-nothing** — `infra/lib/appconfig-content.ts`. Every flag, including the
  `v1_api` cutover flag, is on or off for everyone in a stage. Trevor wants per-user flags later.
  _Design agreed (2026-11-05):_ a Cognito group per beta (e.g. `v1-beta`), so the ID token's
  `cognito:groups` claim says who is in it and no user ids land in this public repo; flag content
  becomes `{enabled, groups}`; a signed-in `GET /v1/me/flags` returns each flag evaluated for the
  caller; the public `/flags` strips `groups` so it never reveals who is targeted. Group changes reach
  a caregiver on their next token refresh (up to an hour) or sign-in. Pre-sign-in screens can't be
  targeted per user. _Trigger:_ the first feature Trevor wants to try on one person before everyone.
- **A password reset leaves every other session signed in** — the PRD's Getting into the app says
  setting a new password ends every other session. Cognito does not do that by itself: checked on dev
  (2026-11-07), a refresh token issued before a password change still mints new tokens after it, so
  another device stays signed in until its refresh token expires. The 2b auth build clears only the
  resetting device's stored Face ID credentials. _Fix:_ a Cognito `PostConfirmation` trigger that
  calls `AdminUserGlobalSignOut` when `triggerSource` is `PostConfirmation_ConfirmForgotPassword`,
  plus the same call after a password change from Settings (which also keeps the changing device
  signed in, per the PRD). _Trigger:_ the Settings build, which owns Change password, or sooner if a
  caregiver needs to lock out a lost device.
