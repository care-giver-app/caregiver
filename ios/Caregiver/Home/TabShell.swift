import SwiftUI

/// The signed-in app: four tabs and the ⊕ button, driven by `StrideTabBar` (PRD
/// "The tab bar"). Home, Team and Settings each hold their own navigation stack; Insights
/// is a named placeholder while it is deferred. Team is
/// where the caregiver's teams change while signed in, so the account Home chooses from
/// follows Team's (`TeamListModel.account`), and picking a receiver there lands on Home. Every way into Quick
/// log — ⊕, Home's empty day, Entry detail, Tracker detail — goes through one presenter
/// (`QuickLog` into `QuickLogPresenter`), which also tells the screens beneath when a
/// run has saved something (`quickLogRuns`). Edits and deletes on Entry detail and
/// Journal note are counted the same way (`homeWrote` into `homeWrites`), and the
/// ones that leave nothing to show go back to Home (`popToHome`).
struct TabShell: View {
    let account: Account
    let trackers: TrackersService
    let home: HomeService
    let team: TeamService
    let onSignOut: () async -> Void
    @Binding var path: [Route]

    @State private var selectedTab: StrideTab = .home
    /// Bumped when the tab showing is tapped again; Team and Settings own their stacks and
    /// empty them when theirs changes (spec "Tapping the tab you are on").
    @State private var teamBackToFirst = 0
    @State private var settingsBackToFirst = 0
    @State private var quickLog = QuickLogPresenter()
    /// Edits and deletes on Entry detail and Journal note, which Home reflects.
    @State private var homeWrites = HomeWriteLog()
    @State private var receiver: ActiveReceiverModel
    @State private var teamList: TeamListModel
    @State private var settings: SettingsModel

    init(account: Account, trackers: TrackersService, home: HomeService, team: TeamService,
         settings: SettingsService, store: LastReceiverStore = .standard,
         settingsDevice: SettingsDevice = SettingsDevice(), settingsAuth: SettingsAuth = .amplify,
         onSignOut: @escaping () async -> Void, path: Binding<[Route]>) {
        self.account = account
        self.trackers = trackers
        self.home = home
        self.team = team
        self.onSignOut = onSignOut
        _path = path
        _receiver = State(initialValue: ActiveReceiverModel(account: account, service: trackers, store: store))
        _teamList = State(initialValue: TeamListModel(account: account, service: team))
        _settings = State(initialValue: SettingsModel(account: account, service: settings, auth: settingsAuth,
                                                      device: settingsDevice))
    }

    /// Picking or adding a care receiver on Team: their Home, as the active one, with Home's
    /// stack emptied so nothing pushed for the last receiver stays under the new one's name.
    /// A receiver just added: active, and their Home is where setting them up starts (spec "Team").
    private func pick(_ r: TeamReceiver) {
        selectedTab = .home
        switchTo(r)
    }

    /// Switch on Team: the caregiver stays where they are, and Home's stack goes back to its
    /// top so it never shows one receiver's screens under another's name (spec "Team").
    private func switchTo(_ r: TeamReceiver) {
        path = []
        Task { await receiver.choose(r.id) }
    }

    /// A care receiver was renamed, moved zone, archived or restored on Care receiver: Home
    /// chooses again from the receivers now (an archived one is never chosen), and Team reads
    /// its lists again.
    private var receiverChanged: ReceiverChanged {
        ReceiverChanged { [receiver, teamList] in
            Task {
                await receiver.load()
                await teamList.load()
            }
        }
    }

    /// The tab bar. See `StrideTabBar.reservedHeight` for why it is an overlay.
    private var tabBar: some View {
        StrideTabBar(selection: $selectedTab, onBackToFirstScreen: backToFirstScreen) {
            quickLog.open(.pick, receiver: receiver.active?.receiver)
        }
    }

    /// The tab showing was tapped again: back to its first screen. Insights has only one.
    private func backToFirstScreen(_ tab: StrideTab) {
        switch tab {
        case .home: path = []
        case .team: teamBackToFirst += 1
        case .settings: settingsBackToFirst += 1
        case .insights: break
        }
    }

    var body: some View {
        TabView(selection: $selectedTab) {
            NavigationStack(path: $path) {
                HomeView(receiver: receiver, home: home, trackers: trackers, team: team)
                    .routeDestinations(service: trackers, home: home, team: team)
                    .strideTabBarClearance()
                    .toolbar(.hidden, for: .tabBar)
            }
            .environment(\.pushRoute, PushRoute { [path = $path] in path.wrappedValue.append($0) })
            .environment(\.popToTrackers, PopToTrackers { [path = $path] in
                path.wrappedValue = Route.poppedToTrackers(path.wrappedValue)
            })
            .environment(\.quickLog, QuickLog { [quickLog = $quickLog, receiver] start, r in
                quickLog.wrappedValue.open(start, receiver: r ?? receiver.active?.receiver)
            })
            .environment(\.quickLogRuns, quickLog.runs)
            .environment(\.homeWrote, HomeWrote { [homeWrites = $homeWrites] write in
                homeWrites.wrappedValue.record(write)
            })
            .environment(\.homeWrites, homeWrites)
            .environment(\.popToHome, PopToHome { [path = $path] in path.wrappedValue = [] })
            .environment(\.receiverChanged, receiverChanged)
            .tag(StrideTab.home)

            NavigationStack {
                Placeholder(title: "Insights", line: "Insights is deferred.")
                    .strideTabBarClearance()
                    .toolbar(.hidden, for: .tabBar)
            }
            .tag(StrideTab.insights)

            TeamTab(model: teamList, service: team, activeReceiverID: receiver.active?.receiver.id,
                      backToFirstScreen: teamBackToFirst, onSwitch: switchTo, onAdded: pick)
                .environment(\.receiverChanged, receiverChanged)
                .tag(StrideTab.team)

            // Team notification settings lives with each team: Notifications' row goes to Team.
            SettingsTab(model: settings, backToFirstScreen: settingsBackToFirst, onSignOut: onSignOut,
                          onTeamNotifications: { selectedTab = .team })
                .tag(StrideTab.settings)
        }
        // Drawn over the tabs, not inset: pushed screens never see a container's inset,
        // so every screen clears the bar itself (`strideTabBarClearance`).
        .overlay(alignment: .bottom) { tabBar.ignoresSafeArea(.keyboard) }
        // Joined, created, left or closed a team on Team: Home chooses again from the teams now.
        .onChange(of: teamList.account) { _, account in
            Task { await receiver.adopt(account) }
        }
        // Renamed in Settings: rosters, coverage and entries carry the name, so Home and Team
        // read again rather than showing the old one until the next sign-in.
        .onChange(of: settings.account.name) { _, _ in
            Task {
                await teamList.refreshAccount()
                await receiver.load()
            }
        }
        .sheet(item: $quickLog.sheet, onDismiss: {
            // Add tracker in Quick log's place made one: push it on Home's stack now the sheet is down.
            guard let created = quickLog.takeCreated() else { return }
            selectedTab = .home
            path.append(.tracker(id: created.trackerID, receiver: created.receiver))
        }) { sheet in
            switch sheet {
            case .quickLog(let start, let r):
                QuickLogSheet(start: start, receiver: r, home: home, trackers: trackers,
                                onAddTracker: { quickLog.swapToAddTracker(r) },
                                onEnd: { quickLog.quickLogEnded($0) })
            case .addTracker(let r):
                AddTrackerSheet(receiver: r, service: trackers) { quickLog.trackerCreated($0.id, receiver: r) }
            case .noReceiver:
                QuickLogNoReceiverSheet()
            }
        }
        .tint(Theme.Colors.accent)
    }
}

/// A named stand-in for a screen not yet built, so no exit dangles.
struct Placeholder<Actions: View>: View {
    let title: String
    let line: String
    @ViewBuilder var actions: Actions

    var body: some View {
        VStack(alignment: .leading, spacing: Theme.Spacing.lg) {
            VStack(alignment: .leading, spacing: Theme.Spacing.xs) {
                Text(title)
                    .font(.system(size: 28, weight: .semibold))
                    .foregroundStyle(Theme.Colors.textPrimary)
                    .accessibilityAddTraits(.isHeader)
                Text(line)
                    .font(.system(size: 14))
                    .foregroundStyle(Theme.Colors.textSecondary)
            }
            Spacer()
            actions
        }
        .padding(Theme.Spacing.lg)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
        .strideBackground()
        .toolbar(.hidden, for: .navigationBar)
    }
}

extension Placeholder where Actions == EmptyView {
    init(title: String, line: String) {
        self.init(title: title, line: line) { EmptyView() }
    }
}

/// Log it or Skip, on a picked occurrence's step.
enum OccurrenceChoice: Equatable, Sendable {
    case logIt, skip
}

/// How Quick log opens (PRD "Quick log").
enum QuickLogStart: Equatable, Identifiable, Sendable {
    /// At the picker: ⊕, and Home's empty-day Log an entry.
    case pick
    /// At the picker with a journal note already picked: Home's Write a note.
    case journalNote
    /// Entry detail's Log it or Skip: holding that one entry, past the picking part, at
    /// its step with the choice made.
    case entry(EntryDetailInfo, choice: OccurrenceChoice)
    /// Tracker detail's Log an entry: scoped to that tracker, past the picking part
    /// unless it has occurrences waiting to pick between.
    case tracker(id: String)

    var id: String {
        switch self {
        case .pick: "pick"
        case .journalNote: "journalNote"
        case .entry(let d, let choice): "entry-\(d.entry.id)-\(choice == .logIt ? "log" : "skip")"
        case .tracker(let id): "tracker-\(id)"
        }
    }
}

/// Opens Quick log. Every way in — ⊕, Home's empty-day Log an entry and Write a note,
/// Entry detail's Log it and Skip, Tracker detail's Log an entry — goes through this one
/// presenter. `receiver` is the screen's own; nil means the active care receiver.
/// TabShell supplies it; elsewhere it does nothing.
struct QuickLog: Sendable {
    let open: @MainActor @Sendable (QuickLogStart, TeamReceiver?) -> Void

    @MainActor func callAsFunction(_ start: QuickLogStart = .pick, receiver: TeamReceiver? = nil) {
        open(start, receiver)
    }
}

private struct QuickLogKey: EnvironmentKey {
    static let defaultValue = QuickLog { _, _ in }
}

extension EnvironmentValues {
    var quickLog: QuickLog {
        get { self[QuickLogKey.self] }
        set { self[QuickLogKey.self] = newValue }
    }
}

/// ⊕ before there is anyone to record for: Quick log is about a care receiver.
struct QuickLogNoReceiverSheet: View {
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        Placeholder(title: "Quick log", line: QuickLogText.noReceiver) {
            StrideButton(title: "Close", style: .secondary) { dismiss() }
        }
    }
}

#if DEBUG
#Preview("Tabs") {
    @Previewable @State var path: [Route] = []
    TabShell(account: TeamFixtures.trevor, trackers: HomeFixtures.trackersService(),
               home: HomeFixtures.service(), team: TeamFixtures.service(), settings: SettingsFixtures.service(),
               store: .inMemory(), settingsDevice: SettingsFixtures.device(), settingsAuth: SettingsAuth(),
               onSignOut: {}, path: $path)
}

#Preview("Quick log, no one to record for") {
    QuickLogNoReceiverSheet()
}
#endif
