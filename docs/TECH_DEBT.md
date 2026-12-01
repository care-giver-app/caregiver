# Tech debt & deferred follow-ups

Known, deliberately-deferred items. Each was evaluated and judged safe to defer at current
(single-family) scale. Revisit before opening the product to more tenants or when the noted trigger
applies.

## From the B1 code review (2026-06-11)

These surfaced in the B1 review; the security/correctness-critical findings were fixed in the B1 PR.
The following were deferred (family-scale-safe today):

- **Authed-route list is duplicated** — `infra/lib/api-stack.ts` (`authedRoutes`) and
  `api/cmd/lambda/mux.go` (`v1authn.Wrap` registrations) list the same routes with nothing keeping them
  in sync. _Fix:_ route sensitive handlers through one wrapped sub-mux and assert parity, or generate
  one list from the other.

## Contract / platform notes

- **Clients must send the Cognito _ID token_, not the access token.** The authenticator (`api/internal/v1/auth.go`) reads
  `email` and `name` from the JWT claims (needed for invite matching and `/me`), and Cognito **access
  tokens do not carry those** — only the **ID token** does. The HTTP API JWT authorizer accepts it
  (`aud` = the app client id). The contract's `bearerAuth` and the docs site's API overview (`docs/api/index.md`) both say so, and the iOS `AuthMiddleware` sends it.
- **Cognito pool uses email as the username.** `signInAliases: { email: true }` ⇒
  `UsernameAttributes: [email]`, so `admin-create-user` etc. must pass the email as `--username`.
- **Repo Go-version pinning.** `shared/go-common` is pinned to `go 1.23.7`, held there by pinning
  `testcontainers-go@v0.35.0` plus several transitive deps (smithy-go, otel, klauspost/compress).
  Renovate may try to bump these and re-raise the `go` directive. The clean fix is to standardize the
  whole repo on **Go 1.24** (CI already uses 1.24; `shared/types-go` is already `go 1.24.3`), which
  lets `go-common` use current testcontainers without the pins.

## Found during the screen-catalogue pass (2026-09-03)

- **`AGENTS.md` may be wrong about the iOS toolchain.** It says Xcode 26+ and an iPhone 17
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
  `care-giver-app/caregiver`. PR deploys to dev, the dev smoke tests, and `cd-main`'s prod deploy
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

## Legacy API hostnames (2026-12-01)

- **The API still answers on `api-v2.caretosher.com` and `api-v2-dev.caretosher.com`.** App builds
  from before the switch to `api(-dev).caretosher.com` call them. _Fix:_ delete the legacy
  `customDomain(...)` call and its default mapping in `infra/lib/api-stack.ts` (the primary name
  becomes the default mapping), plus the legacy names in the infra test and `docs/api/index.md`.
  _Trigger:_ no TestFlight or App Store build older than the switch is still supported.
