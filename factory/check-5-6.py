#!/usr/bin/env python3
"""CHECK 1 for the Claude 5.6 update: list 5.5 model names left in docs and components.
Lines containing an allow-list marker are skipped. Exit 0 when nothing is left."""
import os, re, sys
ROOTS = ["content/docs", "src/components"]
PAT = re.compile(r"Opus 5\.5|Sonnet 5\.5|claude-opus-5-5|claude-sonnet-5-5")
ALLOW = "factory:allow-5.5"  # put {/* factory:allow-5.5 */} on lines that should keep the old name
left = []
for root in ROOTS:
    for d, dirs, files in os.walk(root):
        for f in files:
            if not f.endswith((".mdx", ".md", ".tsx", ".ts")):
                continue
            p = os.path.join(d, f)
            for i, line in enumerate(open(p, encoding="utf-8"), 1):
                if PAT.search(line) and ALLOW not in line:
                    left.append(f"{p}:{i}")
files = sorted({x.rsplit(":", 1)[0] for x in left})
print(f"{len(left)} lines in {len(files)} files")
for p in files:
    print(" ", p)
sys.exit(1 if left else 0)
