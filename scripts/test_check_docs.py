"""Tests for scripts/check-docs.py. Run: python3 -m unittest scripts/test_check_docs.py"""
import importlib.util
import tempfile
import unittest
from pathlib import Path

_spec = importlib.util.spec_from_file_location("check_docs", Path(__file__).with_name("check-docs.py"))
check_docs = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(check_docs)

BLOB = "https://github.com/care-giver-app/caregiver/blob/main/"


class CheckDocsTests(unittest.TestCase):
    def setUp(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.root = Path(self._tmp.name)
        (self.root / "docs").mkdir()
        (self.root / "api").mkdir()
        (self.root / "api" / "real.go").write_text("package api\n")

    def tearDown(self):
        self._tmp.cleanup()

    def page(self, text, name="page.md"):
        path = self.root / "docs" / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text)

    def test_missing_repo_link_fails(self):
        self.page(f"See [it]({BLOB}api/nope.go).\n")
        findings = check_docs.check(self.root)
        self.assertEqual(len(findings), 1)
        self.assertIn("api/nope.go", findings[0])

    def test_existing_repo_link_passes(self):
        self.page(f"See [it]({BLOB}api/real.go#L1) and [dir]({BLOB}api).\n")
        self.assertEqual(check_docs.check(self.root), [])

    def test_account_id_fails(self):
        self.page("The account is 123456789012.\n")
        self.assertEqual(len(check_docs.check(self.root)), 1)

    def test_personal_email_fails(self):
        self.page("Ask someone@gmail.com.\n")
        self.assertEqual(len(check_docs.check(self.root)), 1)

    def test_support_email_passes(self):
        self.page("Write to support@caretosher.com or noreply@caretosher.com.\n")
        self.assertEqual(check_docs.check(self.root), [])

    def test_package_version_is_not_an_email(self):
        self.page("Pinned to testcontainers-go@v0.35.0 and react@18.3.1.\n")
        self.assertEqual(check_docs.check(self.root), [])

    def test_screen_catalogue_is_checked(self):
        self.page("- screen: Landing\n  contains:\n    - someone@gmail.com\n", name="product/x.screens.yaml")
        findings = check_docs.check(self.root)
        self.assertEqual(len(findings), 1)
        self.assertIn("someone@gmail.com", findings[0])

    def test_prd_files_skipped(self):
        self.page("someone@gmail.com 123456789012\n", name="PRD.md")
        self.page("someone@gmail.com\n", name="PRDWorkspace.md")
        self.page("someone@gmail.com\n", name="node_modules/x/README.md")
        self.assertEqual(check_docs.check(self.root), [])


if __name__ == "__main__":
    unittest.main()
