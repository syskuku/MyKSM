#!/usr/bin/env python3
"""Quick inventory helper for MyKSM design-system source gathering.

Usage:
  python scan_design_sources.py <project-root> [--json out.json] [--max-file-kb 1024]

Reads text sources only (no screenshots are opened). It finds candidate design
tokens, CSS custom properties and component-like files. It never edits input.
The output is a starting point; confirm findings by reading the actual source.
"""
import argparse
import collections
import json
import re
from pathlib import Path

SKIP_DIRS = {".git", "node_modules", "build", "dist", ".dart_tool", ".idea", ".vscode", ".next", "coverage", "out"}
TEXT_EXTS = {".css", ".scss", ".sass", ".less", ".html", ".htm", ".js", ".jsx", ".ts", ".tsx", ".dart", ".kt", ".kts", ".java", ".swift", ".m", ".mm", ".xml", ".json", ".yaml", ".yml", ".toml", ".md", ".mdx", ".txt", ".py", ".sh"}
DOC_EXTS = {".md", ".mdx", ".txt", ".rst", ".doc", ".docx", ".pdf"}
COMPONENT_HINTS = ("button", "checkbox", "switch", "slider", "select", "dialog", "sheet", "popover", "tooltip", "tabs", "tab", "badge", "avatar", "alert", "toast", "card", "input", "field", "picker", "radio", "calendar", "pagination", "breadcrumb", "sidebar", "header", "footer", "tile", "menu", "progress", "portal", "collapsible", "overlay")

HEX_RE = re.compile(r"#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{8}\b")
RGBA_RE = re.compile(r"rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(?:\s*,\s*(?:0?\.\d+|1))?\s*\)")
VAR_RE = re.compile(r"(--[a-zA-Z0-9_-]+)\s*:\s*([^;{}]+)")
RADIUS_RE = re.compile(r"border-radius\s*:\s*([^;{}]+)")
FONT_RE = re.compile(r"font-size\s*:\s*([^;{}]+)")

def iter_files(root, max_bytes):
    for p in root.rglob("*"):
        if not p.is_file() or any(part in SKIP_DIRS for part in p.parts):
            continue
        if p.suffix.lower().lower() not in TEXT_EXTS and p.suffix.lower() not in DOC_EXTS:
            continue
        try:
            if p.stat().st_size > max_bytes:
                continue
        except OSError:
            continue
        yield p

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("root")
    ap.add_argument("--json", dest="json_out")
    ap.add_argument("--max-file-kb", type=int, default=1024)
    args = ap.parse_args()
    root = Path(args.root).resolve()
    if not root.exists():
        raise SystemExit("root does not exist: %s" % root)
    colors = collections.Counter(); variables = collections.Counter(); radii = collections.Counter(); fonts = collections.Counter()
    docs = []; code = []; comps = []
    for p in iter_files(root, args.max_file_kb * 1024):
        rel = str(p.relative_to(root)).replace("\\", "/")
        ext = p.suffix.lower()
        if ext in DOC_EXTS:
            docs.append(rel)
            if ext in {".docx", ".pdf"}:
                continue
        else:
            code.append(rel)
        if ext in {".css", ".scss", ".sass", ".less"}:
            try:
                text = p.read_text(encoding="utf-8", errors="ignore")
            except OSError:
                continue
            colors.update(c.upper() for c in HEX_RE.findall(text))
            colors.update(RGBA_RE.findall(text))
            for n, v in VAR_RE.findall(text):
                variables[n] += 1
            radii.update(v.strip() for v in RADIUS_RE.findall(text))
            fonts.update(v.strip() for v in FONT_RE.findall(text))
        name = p.stem.lower()
        if (any(h in name for h in COMPONENT_HINTS) and ext not in DOC_EXTS) or "/components/" in rel.lower() or "/widgets/" in rel.lower():
            comps.append(rel)
    out = {
        "root": str(root),
        "counts": {"docs": len(docs), "code": len(code), "component_candidates": len(comps)},
        "colors_top": colors.most_common(40),
        "css_variables_top": variables.most_common(60),
        "radii_top": radii.most_common(20),
        "font_sizes_top": fonts.most_common(30),
        "docs": docs[:300],
        "component_candidates": comps[:300],
    }
    if args.json_out:
        Path(args.json_out).write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
        print("Wrote " + str(Path(args.json_out).resolve()))
    print("docs=%d code=%d component-candidates=%d colors=%d" % (len(docs), len(code), len(comps), len(colors)))
    print("Top colors:", ", ".join("%s ×%s" % (c, n) for c, n in colors.most_common(12)))
    print("Top variables:", ", ".join("%s ×%s" % (c, n) for c, n in variables.most_common(10)))
    print("Component candidates:", ", ".join(comps[:25]))

if __name__ == "__main__":
    main()
