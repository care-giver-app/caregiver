#!/usr/bin/env python3
"""Check the app's screen catalogues.

Every exit must name a screen that exists, every screen must be reachable, no
screen may be a dead end, and no screen may be defined twice. Screens live in
docs/product/*.screens.yaml, one file per area. Areas not yet moved out of
docs/PRD.md are still read from its ```yaml fences, and both are checked as one
set, so an exit from one area into another is checked wherever each one lives.
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KINDS = {"push", "sheet", "swap", "stays", "tab", "root", "out", "back", "???"}
# Destinations that deliberately leave the app or point outside the catalogue.
EXTERNAL = (
    "the phone",
    "the Settings app",
    "the mail app",
    "the iPhone's color picker",
    "the terms",
    "the privacy policy",
    "the screen that raised it",
    "???",
)


def unfold(block):
    """Join YAML folded scalars (`key: >` + indented lines) onto one line."""
    out, lines, i = [], block.splitlines(), 0
    while i < len(lines):
        line = lines[i]
        if m := re.match(r"^(\s*)(-\s+)?(\w+): >-?\s*$", line):
            indent = len(m.group(1)) + (len(m.group(2)) if m.group(2) else 0)
            parts, i = [], i + 1
            while i < len(lines) and (not lines[i].strip() or len(lines[i]) - len(lines[i].lstrip()) > indent):
                parts.append(lines[i].strip())
                i += 1
            prefix = m.group(1) + (m.group(2) or "")
            out.append(f"{prefix}{m.group(3)}: {' '.join(p for p in parts if p)}")
            continue
        out.append(line)
        i += 1
    return "\n".join(out)


def parse(block):
    """The screens in one block of catalogue YAML, as (name, data) pairs in order."""
    screens = []
    for line in unfold(block).splitlines():
        if m := re.match(r"^- screen: (.+)$", line):
            screens.append((value(m.group(1)), {"exits": [], "kind": None}))
        elif not screens:
            continue  # not a catalogue, or nothing before its first screen
        elif m := re.match(r"^  kind: (.+)$", line):
            screens[-1][1]["kind"] = value(m.group(1))
        elif m := re.match(r"^      to: (.+)$", line):
            screens[-1][1]["exits"].append(("to", value(m.group(1))))
        elif m := re.match(r"^      as: (.+)$", line):
            screens[-1][1]["exits"].append(("as", value(m.group(1))))
    return screens


def value(raw):
    """A YAML scalar's text: trimmed, with surrounding quotes removed."""
    raw = raw.strip()
    if len(raw) >= 2 and raw[0] == raw[-1] and raw[0] in "\"'":
        return raw[1:-1]
    return raw


def prose(root):
    """Every file the spec lives in, for counting ??? marks: the PRD, product pages and catalogues."""
    product = root / "docs" / "product"
    files = [root / "docs" / "PRD.md", *sorted(product.glob("*.md*")), *sorted(product.glob("*.screens.yaml"))]
    return "".join(f.read_text() for f in files if f.exists())


def sources(root):
    """Each catalogue as (where it lives, its YAML text)."""
    for path in sorted((root / "docs" / "product").glob("*.screens.yaml")):
        yield path.relative_to(root), path.read_text()
    prd = root / "docs" / "PRD.md"
    if prd.exists():
        for block in re.findall(r"```yaml\n(.*?)```", prd.read_text(), re.S):
            yield prd.relative_to(root), block


def resolve(dest, names):
    """A destination names a screen if it is that screen, or starts with it."""
    if dest.startswith(EXTERNAL):
        return dest
    hits = [n for n in names if dest == n or dest.startswith(n + ",") or dest.startswith(n + " ")]
    return max(hits, key=len) if hits else None


def check(root):
    """Return (summary line, problems)."""
    screens, where, problems, reached = {}, {}, [], set()
    for source, block in sources(root):
        for name, data in parse(block):
            if name in screens:
                problems.append(f"defined twice: {name!r} in {where[name]} and {source}")
            screens[name], where[name] = data, source
    names = set(screens)

    for name, data in screens.items():
        tos = [v for k, v in data["exits"] if k == "to"]
        ases = [v for k, v in data["exits"] if k == "as"]
        if not tos:
            problems.append(f"dead end: {name!r} has no exits")
        for dest in tos:
            target = resolve(dest, names)
            if target is None:
                problems.append(f"unknown destination: {name!r} -> {dest!r}")
            elif target in names:
                reached.add(target)
        for kind in ases:
            if kind not in KINDS:
                problems.append(f"unknown exit kind: {name!r} uses {kind!r}")

    entry = {"Landing"}
    for name in sorted(names - reached - entry):
        problems.append(f"unreachable: nothing exits to {name!r}")

    exits = sum(len([v for k, v in d["exits"] if k == "to"]) for d in screens.values())
    opens = len(re.findall(r"\?\?\?", prose(root)))
    return f"{len(screens)} screens, {exits} exits, {opens} open questions marked ???", problems


def main():
    summary, problems = check(ROOT)
    print(summary)
    for problem in problems:
        print(f"  {problem}")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
