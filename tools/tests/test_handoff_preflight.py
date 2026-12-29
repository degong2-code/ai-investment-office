import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from handoff_preflight import check  # noqa: E402


class PreflightTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.git("init", "-q")
        self.git("config", "user.name", "Fixture")
        self.git("config", "user.email", "fixture@example.invalid")
        self.doc = self.root / "canon.md"
        self.doc.write_text("baseline\n", encoding="utf-8")
        self.git("add", "canon.md")
        self.git("commit", "-qm", "baseline")
        self.base = self.git("rev-parse", "HEAD")
        self.manifest = {"version": 1, "baseline_commit": self.base, "files": [
            {"path": "canon.md", "git_blob_sha": self.git("rev-parse", self.base + ":canon.md")}
        ]}
        self.save()
        self.git("add", "manifest.json")
        self.git("commit", "-qm", "manifest")

    def git(self, *args):
        return subprocess.check_output(["git", "-C", str(self.root), *args]).decode().strip()

    def save(self):
        (self.root / "manifest.json").write_text(json.dumps(self.manifest), encoding="utf-8")

    def check(self):
        return check(self.root, "manifest.json")

    def test_valid(self):
        r = self.check()
        self.assertTrue(r["ok"], r)
        self.assertEqual(r["files_checked"], 1)
        self.assertFalse(r["dirty"])

    def test_later_commit_with_changed_doc(self):
        self.doc.write_text("legitimate revision\n", encoding="utf-8")
        self.git("add", "canon.md")
        self.git("commit", "-qm", "revision")
        r = self.check()
        self.assertTrue(r["ok"], r)
        self.assertEqual(r["changed_since_baseline"], ["canon.md"])

    def test_dirty_doc(self):
        self.doc.write_text("dirty\n", encoding="utf-8")
        r = self.check()
        self.assertTrue(r["ok"], r)
        self.assertTrue(r["dirty"])

    def test_missing_file(self):
        self.doc.unlink()
        self.assertFalse(self.check()["ok"])

    def test_wrong_blob(self):
        self.manifest["files"][0]["git_blob_sha"] = "0" * 40
        self.save()
        self.assertFalse(self.check()["ok"])

    def test_missing_baseline(self):
        self.manifest["baseline_commit"] = "0" * 40
        self.save()
        self.assertFalse(self.check()["ok"])

    def test_nonancestor(self):
        self.git("checkout", "--orphan", "unrelated")
        self.git("commit", "-qm", "unrelated")
        self.assertFalse(self.check()["ok"])

    def test_unsafe_path(self):
        self.manifest["files"][0]["path"] = "../not-part-of-repo"
        self.save()
        self.assertFalse(self.check()["ok"])

    def test_duplicate_path(self):
        self.manifest["files"].append(dict(self.manifest["files"][0]))
        self.save()
        self.assertFalse(self.check()["ok"])

    def test_malformed_manifest(self):
        (self.root / "manifest.json").write_text("{", encoding="utf-8")
        self.assertFalse(self.check()["ok"])

    def test_empty_manifest(self):
        self.manifest["files"] = []
        self.save()
        self.assertFalse(self.check()["ok"])


if __name__ == "__main__":
    unittest.main()
