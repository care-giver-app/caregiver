"""Tests for scripts/check-screens.py. Run: python3 -m unittest scripts/test_check_screens.py"""
import importlib.util
import tempfile
import unittest
from pathlib import Path

_spec = importlib.util.spec_from_file_location("check_screens", Path(__file__).with_name("check-screens.py"))
check_screens = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(check_screens)

LANDING = """\
- screen: Landing
  kind: push
  exits:
    - action: Sign in
      to: Sign in
      as: push
"""

SIGN_IN = """\
- screen: Sign in
  kind: push
  exits:
    - action: Sign in
      to: Home
      as: root
"""

HOME = """\
- screen: Home
  kind: tab
  exits:
    - action: sign out
      to: Landing
      as: root
"""


class CheckScreensTests(unittest.TestCase):
    def setUp(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.root = Path(self._tmp.name)
        (self.root / "docs" / "product").mkdir(parents=True)

    def tearDown(self):
        self._tmp.cleanup()

    def area(self, name, text):
        (self.root / "docs" / "product" / f"{name}.screens.yaml").write_text(text)

    def prd(self, *blocks):
        body = "".join(f"#### Screens\n\n```yaml\n{b}```\n\n" for b in blocks)
        (self.root / "docs" / "PRD.md").write_text(f"# Product Requirements\n\n{body}")

    def problems(self):
        return check_screens.check(self.root)[1]

    def test_complete_app_passes(self):
        self.area("getting-in", LANDING + "\n" + SIGN_IN)
        self.area("home", HOME)
        self.assertEqual(self.problems(), [])

    def test_exit_from_a_yaml_file_into_the_prd_resolves(self):
        self.area("getting-in", LANDING + "\n" + SIGN_IN)
        self.prd(HOME)
        self.assertEqual(self.problems(), [])

    def test_works_once_the_prd_is_gone(self):
        self.area("getting-in", LANDING + "\n" + SIGN_IN + "\n" + HOME)
        self.assertFalse((self.root / "docs" / "PRD.md").exists())
        self.assertEqual(self.problems(), [])

    def test_unknown_destination_fails(self):
        self.area("getting-in", LANDING + "\n" + SIGN_IN)
        self.assertEqual(self.problems(), ["unknown destination: 'Sign in' -> 'Home'"])

    def test_screen_defined_twice_fails(self):
        self.area("getting-in", LANDING + "\n" + SIGN_IN)
        self.area("home", HOME)
        self.prd(HOME)
        problems = self.problems()
        self.assertEqual(len(problems), 1)
        self.assertIn("defined twice: 'Home'", problems[0])

    def test_unreachable_screen_fails(self):
        orphan = "- screen: Orphan\n  kind: push\n  exits:\n    - action: x\n      to: Landing\n      as: back\n"
        self.area("getting-in", LANDING + "\n" + SIGN_IN + "\n" + HOME + "\n" + orphan)
        self.assertEqual(self.problems(), ["unreachable: nothing exits to 'Orphan'"])

    def test_quoted_destination_resolves(self):
        self.area("getting-in", LANDING + "\n" + SIGN_IN.replace("to: Home", 'to: "Home"') + "\n" + HOME)
        self.assertEqual(self.problems(), [])

    def test_yaml_that_is_not_a_catalogue_is_ignored(self):
        self.area("getting-in", LANDING + "\n" + SIGN_IN + "\n" + HOME)
        self.prd("  kind: push\nsomething: else\n")
        self.assertEqual(self.problems(), [])

    def test_open_questions_counted_across_the_spec(self):
        self.area("getting-in", LANDING + "\n" + SIGN_IN + "\n" + HOME + "  open:\n    - ??? who\n")
        (self.root / "docs" / "product" / "getting-in.mdx").write_text("- ??? a gap\n")
        self.prd(LANDING.replace("Landing", "Elsewhere").replace("to: Sign in", "to: Home"))
        summary, _ = check_screens.check(self.root)
        self.assertIn("2 open questions", summary)

    def test_dead_end_and_unknown_kind_fail(self):
        dead = "- screen: Home\n  kind: tab\n  exits: []\n"
        bad = SIGN_IN.replace("as: root", "as: teleport")
        self.area("getting-in", LANDING + "\n" + bad + "\n" + dead)
        self.assertEqual(
            sorted(self.problems()),
            ["dead end: 'Home' has no exits", "unknown exit kind: 'Sign in' uses 'teleport'"],
        )


if __name__ == "__main__":
    unittest.main()
