"""Tests for suite → PyPI engine wiring (no Bastion source vendored)."""

from __future__ import annotations

from mcp_bastion_suite import __version__, engine_version
from mcp_bastion_suite.cli import main
from mcp_bastion_suite.engine import ENGINE_DIST, get_engine_version


def test_suite_version():
    assert __version__ == "0.2.0"


def test_engine_from_pypi_metadata():
    ver = get_engine_version()
    assert ver and ver != "unknown"
    # Must resolve via installed distribution name, not a local vendored tree.
    assert ENGINE_DIST == "mcp-bastion-python"
    assert engine_version() == ver


def test_cli_version(capsys):
    code = main(["--version"])
    assert code == 0
    out = capsys.readouterr().out
    assert "mcp-bastion-suite" in out
    assert "mcp-bastion-python" in out
    assert "pypi.org/project/mcp-bastion-python" in out


def test_cli_doctor_suite_only(capsys):
    code = main(["doctor", "--suite-only"])
    assert code == 0
    captured = capsys.readouterr()
    out = captured.out
    assert "mcp-bastion-python" in out
    assert "mcp-bastion-suite" in out
    assert "connectors layer" in out
    # Security default: surface pip-audit presence (warn on stderr if missing).
    assert "pip-audit" in (captured.out + captured.err)
