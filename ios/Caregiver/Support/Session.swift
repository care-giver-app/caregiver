import Foundation
import Amplify
import CaregiverAPI

@MainActor
@Observable
final class Session {
    enum State: Equatable {
        case checking
        case signedOut
        /// Signed in, on no care team → Join a care team.
        case v1NoTeam(Account)
        /// Signed in, on at least one care team.
        case v1Ready(Account)
    }

    private(set) var state: State = .checking
    private(set) var signedOutExplicitly = false

    let client: Client?
    private let bootstrapV1: () async throws -> Account
    private let signOutHandler: () async -> Void

    /// The configured client; only call from feature screens (always present at runtime).
    var api: Client { client! }

    /// Testable initializer.
    init(client: Client? = nil,
         bootstrapV1: @escaping () async throws -> Account,
         signOutHandler: @escaping () async -> Void) {
        self.client = client
        self.bootstrapV1 = bootstrapV1
        self.signOutHandler = signOutHandler
    }

    /// Production initializer: real Amplify sign-in check + GET /v1/me.
    convenience init() {
        let client = APIClient.make(tokenProvider: CognitoTokenProvider())
        self.init(
            client: client,
            bootstrapV1: {
                let authSession = try await Amplify.Auth.fetchAuthSession()
                guard authSession.isSignedIn else { throw NotSignedIn() }
                let response = try await client.getMyAccount()
                let account = try response.ok.body.json
                return Account(
                    name: account.caregiver.name,
                    email: account.caregiver.email,
                    teams: account.teams.map {
                        Account.Team(teamID: $0.teamId, name: $0.name, role: $0.role.rawValue)
                    },
                    userID: account.caregiver.userId
                )
            },
            signOutHandler: { _ = await Amplify.Auth.signOut() }
        )
    }

    struct NotSignedIn: Error {}

    func refresh() async {
        state = .checking
        do {
            let account = try await bootstrapV1()
            signedOutExplicitly = false
            state = account.teams.isEmpty ? .v1NoTeam(account) : .v1Ready(account)
        } catch {
            state = .signedOut
        }
    }

    func signOut() async {
        await signOutHandler()
        signedOutExplicitly = true
        state = .signedOut
    }
}
