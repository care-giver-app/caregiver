import XCTest
@testable import Caregiver

/// Sign-in resolution: `GET /v1/me` decides Join a care team or Home.
@MainActor
final class SessionTests: XCTestCase {
    private let noTeam = Account(name: "Trevor", email: "twilliams0095@gmail.com", teams: [])
    private let onTeam = Account(name: "Trevor", email: "twilliams0095@gmail.com", teams: [
        .init(teamID: "t1", name: "The Riverside Group", role: "admin"),
    ])

    private func session(account: Account?) -> Session {
        Session(bootstrap: {
            guard let account else { throw Session.NotSignedIn() }
            return account
        }, signOutHandler: {})
    }

    func testNoTeamGoesToJoinACareTeam() async {
        let s = session(account: noTeam)
        await s.refresh()
        XCTAssertEqual(s.state, .noTeam(noTeam))
    }

    func testATeamGoesToReady() async {
        let s = session(account: onTeam)
        await s.refresh()
        XCTAssertEqual(s.state, .ready(onTeam))
    }

    func testBootstrapFailureGoesToSignedOut() async {
        let s = session(account: nil)
        await s.refresh()
        XCTAssertEqual(s.state, .signedOut)
    }

    func testSignOutFromReady() async {
        let s = session(account: onTeam)
        await s.refresh()
        await s.signOut()
        XCTAssertEqual(s.state, .signedOut)
        XCTAssertTrue(s.signedOutExplicitly)
    }
}
