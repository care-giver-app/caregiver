#!/usr/bin/env python3
"""Check the docs site's pages under docs/.

The site is public, and it links into the code. Pages include the screen
catalogues (*.screens.yaml) the product pages draw their diagrams from. This fails when a page links to
a repo file that no longer exists, or when something that looks like an AWS
account ID or a personal email address lands on a page.
"""
import re
import sys
from pathlib import Path

BLOB = re.compile(r"https://github\.com/care-giver-app/caregiver/(?:blob|tree)/main/([^\s)#?\"'>]+)")
ACCOUNT_ID = re.compile(r"(?<![\w.-])\d{12}(?![\w-])")
EMAIL = re.compile(r"[\w.+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}(?![\w-]|\.\w)")
ALLOWED_EMAIL = re.compile(r"^(support|noreply)@caretosher\.com$", re.I)
SKIP_FILES = {"_workspace.md"}  # raw notes, never published
SKIP_DIRS = {"node_modules", "build", ".docusaurus"}


def pages(root: Path):
    files = [*(root / "docs").rglob("*.md*"), *(root / "docs").rglob("*.screens.yaml")]
    for path in sorted(files):
        rel = path.relative_to(root / "docs")
        if path.name in SKIP_FILES or SKIP_DIRS.intersection(rel.parts):
            continue
        yield path


def check(root: Path) -> list[str]:
    findings = []
    for path in pages(root):
        where = path.relative_to(root)
        for n, line in enumerate(path.read_text().splitlines(), 1):
            for target in BLOB.findall(line):
                if not (root / target).exists():
                    findings.append(f"{where}:{n}: links to {target}, which does not exist")
            if ACCOUNT_ID.search(line):
                findings.append(f"{where}:{n}: looks like an AWS account ID")
            for email in EMAIL.findall(line):
                if not ALLOWED_EMAIL.match(email):
                    findings.append(f"{where}:{n}: email address {email} on a public page")
    return findings


def main() -> int:
    findings = check(Path(__file__).resolve().parent.parent)
    for finding in findings:
        print(finding)
    return 1 if findings else 0


if __name__ == "__main__":
    sys.exit(main())
