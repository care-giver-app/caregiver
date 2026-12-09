import SwiftUI

/// Every screen pushed on the signed-in stack. The stack is driven by one
/// path of these and one `navigationDestination(for:)` at its root, because
/// SwiftUI mis-orders a stack that mixes value pushes with `isPresented` or
/// `item` destinations: the value-pushed screen lands beneath the other one, so
/// a tap only flashes and Back reveals the screen it should have shown.
///
/// Whether the caller may manage trackers rides on each route's `TeamReceiver`
/// (`canManage`), so every pushed screen knows without reaching for the account.
enum Route: Hashable {
    /// The Trackers list, opening on `filter` — Home's needs-attention See all chooses
    /// that filter for it (spec "Home"); everywhere else it opens on Active.
    case trackers(TeamReceiver, filter: TrackerListFilter = .active)
    case tracker(id: String, receiver: TeamReceiver)
    case schedules(trackerID: String, trackerName: String, receiver: TeamReceiver)
    /// Care receiver, from Home's header (spec "Home").
    case careReceiver(TeamReceiver)
    /// Entry detail, from Home, Coming up, or Tracker detail's entries.
    case entry(id: String, receiver: TeamReceiver)
    case journalNote(id: String, receiver: TeamReceiver)
    /// Coming up in full.
    case comingUp(TeamReceiver)
}

extension View {
    /// Registers every `Route` destination. Apply once, at the stack's root. `team` is
    /// Care receiver's; previews that never push it may leave it unstubbed.
    func routeDestinations(service: TrackersService, home: HomeService, team: TeamService = TeamService()) -> some View {
        navigationDestination(for: Route.self) { route in
            Group {
                switch route {
                case .trackers(let receiver, let filter):
                    TrackersView(receiver: receiver, service: service, initialFilter: filter)
                case .tracker(let id, let receiver):
                    TrackerDetailView(trackerID: id, receiver: receiver, service: service)
                case .schedules(let trackerID, let trackerName, let receiver):
                    SchedulesView(trackerID: trackerID, trackerName: trackerName, receiver: receiver,
                                    service: service)
                case .careReceiver(let receiver):
                    CareReceiverView(receiver: receiver, service: team)
                case .entry(let id, let receiver):
                    EntryDetailView(entryID: id, receiver: receiver, home: home)
                case .journalNote(let id, let receiver):
                    JournalNoteView(noteID: id, receiver: receiver, home: home)
                case .comingUp(let receiver):
                    ComingUpView(receiver: receiver, home: home)
                }
            }
            // Pushed screens don't inherit the stack's inset, so each clears the bar itself.
            .strideTabBarClearance()
        }
    }
}

/// Appends a route to the one stack, for a screen that must push without a
/// `NavigationLink` — Trackers, landing on a tracker Add tracker just made. RootView,
/// which owns the stack's path, supplies it; elsewhere it does nothing.
struct PushRoute: Sendable {
    let push: @MainActor @Sendable (Route) -> Void

    @MainActor func callAsFunction(_ route: Route) { push(route) }
}

private struct PushRouteKey: EnvironmentKey {
    static let defaultValue = PushRoute { _ in }
}

extension EnvironmentValues {
    var pushRoute: PushRoute {
        get { self[PushRouteKey.self] }
        set { self[PushRouteKey.self] = newValue }
    }
}

extension Route {
    /// `path` taken back to its last Trackers list — where Pause lands (PRD "Pause this
    /// tracker?"). With no Trackers list on it, back to the stack's root.
    static func poppedToTrackers(_ path: [Route]) -> [Route] {
        guard let i = path.lastIndex(where: { if case .trackers = $0 { true } else { false } }) else { return [] }
        return Array(path[...i])
    }
}

/// Takes the one stack back to its Trackers list, for a pushed screen that must go
/// back further than its own Back — Tracker detail or Schedules once their tracker is
/// paused. RootView, which owns the stack's path, supplies it; elsewhere it does nothing.
struct PopToTrackers: Sendable {
    let pop: @MainActor @Sendable () -> Void

    @MainActor func callAsFunction() { pop() }
}

private struct PopToTrackersKey: EnvironmentKey {
    static let defaultValue = PopToTrackers {}
}

extension EnvironmentValues {
    var popToTrackers: PopToTrackers {
        get { self[PopToTrackersKey.self] }
        set { self[PopToTrackersKey.self] = newValue }
    }
}
