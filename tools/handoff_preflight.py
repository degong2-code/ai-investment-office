"""Read-only AI IV transfer integrity check; Python 3.8+, Git, no dependencies."""
import argparse
import json
import os
import re
import subprocess
from pathlib import Path, PurePosixPath

DEFAULT_MANIFEST = "docs/handoff/CODEX_HANDOFF_MANIFEST_20261229.json"
SHA = re.compile(r"^[0-9a-f]{40}$")


def git(root, *args):
    p = subprocess.run(
        ["git", "-C", str(root), *args], stdout=subprocess.PIPE,
        stderr=subprocess.PIPE, check=False, timeout=30,
        env=dict(os.environ, GIT_OPTIONAL_LOCKS="0"),
    )
    return p.returncode, p.stdout


def checked_git(root, *args):
    code, out = git(root, *args)
    if code:
        # Do not echo Git stderr: it may include local paths or private config.
        raise ValueError("Git command failed: " + args[0])
    return out


def safe_file(root, name):
    if not isinstance(name, str) or not name or "\\" in name:
        raise ValueError("invalid manifest path")
    p = PurePosixPath(name)
    if p.is_absolute() or ".." in p.parts or str(p) != name or ":" in name:
        raise ValueError("unsafe manifest path")
    target = root.joinpath(*p.parts)
    if root not in target.resolve().parents:
        raise ValueError("manifest path escapes repository")
    if any(root.joinpath(*p.parts[:i]).is_symlink() for i in range(1, len(p.parts) + 1)):
        raise ValueError("symlink in manifest path")
    return target


def check(location, manifest=DEFAULT_MANIFEST):
    result = {"ok": False, "baseline": None, "head": None, "branch": None,
              "dirty": None, "files_checked": 0,
              "changed_since_baseline": [], "errors": []}
    try:
        root = Path(checked_git(location, "rev-parse", "--show-toplevel").decode().strip()).resolve()
        result["head"] = checked_git(root, "rev-parse", "HEAD").decode().strip()
        branch_rc, branch = git(root, "symbolic-ref", "--short", "HEAD")
        result["branch"] = branch.decode().strip() if branch_rc == 0 else "(detached)"
        result["dirty"] = bool(checked_git(root, "status", "--porcelain", "-z"))
        data = json.loads(safe_file(root, manifest).read_text(encoding="utf-8"))
        base = data.get("baseline_commit")
        rows = data.get("files")
        if data.get("version") != 1 or not isinstance(base, str) or not SHA.fullmatch(base):
            raise ValueError("invalid manifest version or baseline commit")
        if not isinstance(rows, list) or not rows:
            raise ValueError("manifest contains no files")
        result["baseline"] = base
        checked_git(root, "cat-file", "-e", base + "^{commit}")
        if git(root, "merge-base", "--is-ancestor", base, "HEAD")[0] != 0:
            raise ValueError("baseline is not an ancestor of HEAD (check shallow history or branch)")
        seen = set()
        for row in rows:
            if not isinstance(row, dict):
                raise ValueError("invalid manifest row")
            name, expected = row.get("path"), row.get("git_blob_sha")
            target = safe_file(root, name)
            if name in seen or not isinstance(expected, str) or not SHA.fullmatch(expected):
                raise ValueError("duplicate path or invalid blob SHA")
            seen.add(name)
            rc, blob = git(root, "rev-parse", "--verify", base + ":" + name)
            if rc or blob.decode().strip() != expected:
                result["errors"].append("baseline blob mismatch: " + name)
                continue
            if not target.is_file():
                result["errors"].append("working file missing: " + name)
                continue
            # Use raw bytes; CRLF conversions count as informational changes.
            # Git hash-object without -w writes no object.
            current = checked_git(root, "hash-object", "--no-filters", "--", name).decode().strip()
            if current != expected:
                result["changed_since_baseline"].append(name)
            result["files_checked"] += 1
    except (OSError, ValueError, TypeError, AttributeError, subprocess.TimeoutExpired) as exc:
        # OSError may embed a sensitive path; suppress its detail.
        result["errors"].append(str(exc) if isinstance(exc, ValueError) else type(exc).__name__)
    result["ok"] = not result["errors"]
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", default=".")
    parser.add_argument("--manifest", default=DEFAULT_MANIFEST,
                        help="repository-relative path to manifest")
    args = parser.parse_args()
    result = check(Path(args.root), args.manifest)
    print(json.dumps(result, ensure_ascii=True, indent=2))
    return 0 if result["ok"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
