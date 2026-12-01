import SwiftUI

struct RootView: View {
    @Environment(Session.self) private var session
    @State private var auth = AuthModel()
    @AppStorage("faceIDEnabled") private var faceIDEnabled = false
    @AppStorage(DeviceSignIn.faceIDOfferedKey) private var faceIDOffered = false
    @State private var showOfferFaceID = false
    @State private var routePath: [Route] = []

    var body: some View {
        Group {
            switch session.state {
            case .checking:
                StrideLoadingView()
            case .signedOut:
                authFlow
            case .noTeam(let account):
                NavigationStack {
                    JoinCareTeamView(account: account,
                                     service: .live(session.api),
                                     onJoined: { await session.refresh() },
                                     onSignOut: { await session.signOut() })
                }
                .tint(Theme.Colors.accent)
            case .ready(let account):
                TabShell(account: account, trackers: .live(session.api), home: .live(session.api),
                           team: .live(session.api),
                           settings: .live(session.api,
                                           anonymousClient: APIClient.make(tokenProvider: NoTokenProvider())),
                           onSignOut: { routePath = []; await session.signOut() }, path: $routePath)
                    // A change of teams chooses the active care receiver afresh, and the
                    // screens pushed for the old one go with it.
                    .id(Self.teamsKey(session.state))
            }
        }
        // The path outlives the rebuilt shell, so it is emptied when the teams change.
        .onChange(of: Self.teamsKey(session.state)) { routePath = [] }
        .task {
            auth.onSignedIn = { await session.refresh() }
            await session.refresh()
        }
        .onChange(of: session.state) {
            switch session.state {
            case .signedOut:
                auth.reset()
                // Never after a deliberate sign out: that is a caregiver saying they want out.
                if !session.signedOutExplicitly && faceIDEnabled && BiometricAuth.isAvailable
                    && auth.hasStoredCredentials {
                    Task {
                        let granted = await BiometricAuth.authenticate(reason: "Sign in to CareToSher")
                        if granted { await auth.signInWithBiometrics() }
                    }
                }
            case .ready:
                if AuthModel.shouldOfferFaceID(biometryAvailable: BiometricAuth.isAvailable,
                                               enabled: faceIDEnabled,
                                               alreadyOffered: faceIDOffered,
                                               hasPassword: auth.hasPasswordInMemory) {
                    faceIDOffered = true
                    showOfferFaceID = true
                }
            default:
                break
            }
        }
        .sheet(isPresented: $showOfferFaceID) {
            OfferFaceIDSheet {
                auth.enableBiometrics()
                faceIDEnabled = true
            }
        }
    }

    /// What rebuilds the tab shell: the teams the caregiver is on, nil outside it.
    static func teamsKey(_ state: Session.State) -> [String]? {
        guard case .ready(let account) = state else { return nil }
        return account.teams.map(\.teamID)
    }
}

// MARK: - Auth flow
private extension RootView {
    /// Landing, with Sign in or Sign up pushed over it — never both: they swap —
    /// and the one sheet Getting in raises (PRD "Getting into the app").
    var authFlow: some View {
        @Bindable var auth = auth
        return NavigationStack(path: $auth.path) {
            AuthLandingView(onSignIn: { auth.show(.signIn) },
                            onSignUp: { auth.show(.signUp) })
                .navigationDestination(for: AuthScreen.self) { screen in
                    switch screen {
                    case .signIn: SignInView(model: auth)
                    case .signUp: SignUpView(model: auth)
                    }
                }
        }
        .tint(Theme.Colors.accent)
        .sheet(isPresented: Binding(get: { auth.sheet != nil },
                                    set: { if !$0 { auth.dismissSheet() } })) {
            AuthSheetView(model: auth)
        }
    }
}
