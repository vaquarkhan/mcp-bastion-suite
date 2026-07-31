"""Minimal e2e: validate + scan shared sample tools via suite CLI."""

from __future__ import annotations

from pathlib import Path

from mcp_bastion_suite.cli import main

ROOT = Path(__file__).resolve().parents[2]
SHARED_POLICY = ROOT / "examples" / "_shared" / "bastion.yaml"
SHARED_TOOLS = ROOT / "examples" / "_shared" / "data" / "tools.json"


def test_e2e_validate_shared_policy():
    assert SHARED_POLICY.is_file(), SHARED_POLICY
    assert main(["validate", "--config", str(SHARED_POLICY)]) == 0


def test_e2e_scan_shared_tools(tmp_path: Path):
    assert SHARED_TOOLS.is_file(), SHARED_TOOLS
    out_dir = tmp_path / ".bastion" / "scan"
    out_dir.mkdir(parents=True)
    out = out_dir / "tools.json"
    code = main(
        [
            "scan",
            str(SHARED_TOOLS),
            "--format",
            "json",
            "-o",
            str(out),
        ]
    )
    # Sample catalog includes high-risk tools (e.g. run_sql) — engine exits 1 when
    # findings are at/above high severity, but still writes the report.
    assert code in (0, 1)
    assert out.is_file()
    assert out.stat().st_size > 0


def test_e2e_engine_semver_floor():
    from packaging.version import Version

    from mcp_bastion_suite.engine import get_engine_version

    ver = Version(get_engine_version())
    assert ver >= Version("4.0.0"), f"engine {ver} below required floor 4.0.0"
