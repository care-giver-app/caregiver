import XCTest
@testable import Caregiver

/// Spec "Tapping the tab you are on" (Product overview).
final class StrideTabBarTests: XCTestCase {
    func testTappingAnotherTabSelectsIt() {
        XCTAssertEqual(StrideTab.team.tapped(showing: .home), .select)
        XCTAssertEqual(StrideTab.home.tapped(showing: .settings), .select)
    }

    func testTappingTheTabShowingGoesBackToItsFirstScreen() {
        for tab in StrideTab.allCases {
            XCTAssertEqual(tab.tapped(showing: tab), .backToFirstScreen)
        }
    }
}
