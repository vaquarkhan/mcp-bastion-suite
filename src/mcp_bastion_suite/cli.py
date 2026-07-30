"""CLI: thin suite wrapper that always delegates to PyPI mcp-bastion-python."""

from __future__ import annotations

import argparse
import sys

from mcp_bastion_suite import __version__ as SUITE_VERSION
from mcp_bastion_suite.engine import (
    EngineNotInstalledError,
    engine_cli_main,
    get_engine_version,
    require_engine,
)


def _print_versions() -> None:
    engine = "not-installed"
    try:
        engine = get_engine_version()
    except EngineNotInstalledError:
        pass
    print(f"mcp-bastion-suite {SUITE_VERSION} (engine mcp-bastion-python {engine})")
    print("Engine source: https://pypi.org/project/mcp-bastion-python/")
    print("Engine repo:   https://github.com/vaquarkhan/MCP-Bastion")


def _normalize_system_exit(exc: SystemExit) -> int:
    code = exc.code
    if code is None or code is False:
        return 0
    if code is True:
        return 1
    if isinstance(code, int):
        return code
    return 0


def _cmd_doctor(argv: list[str]) -> int:
    """Suite-level doctor: confirm PyPI engine; optionally forward to mcp-bastion doctor."""
    suite_only = False
    forward: list[str] = []
    for a in argv:
        if a in ("--suite-only", "--connectors-only"):
            suite_only = True
        else:
            forward.append(a)

    try:
        require_engine()
        eng = get_engine_version()
    except EngineNotInstalledError as exc:
        print(str(exc), file=sys.stderr)
        return 1

    print(f"OK: mcp-bastion-python {eng} (PyPI)")
    print(f"OK: mcp-bastion-suite {SUITE_VERSION}")
    _doctor_pip_audit()
    if suite_only:
        print("OK: connectors layer (skipped engine doctor — use without --suite-only for full checks)")
        return 0

    # Forward remaining args to engine doctor (may load ML / bastion.yaml).
    bastion_main = engine_cli_main()
    old = sys.argv
    try:
        sys.argv = [old[0], "doctor", *forward]
        result = bastion_main()
        return int(result or 0)
    except SystemExit as exc:
        return _normalize_system_exit(exc)
    finally:
        sys.argv = old


def _doctor_pip_audit() -> None:
    """Surface dependency audit status (security suite should not stay silent)."""
    try:
        import pip_audit  # noqa: F401
    except ImportError:
        print(
            "WARN: pip-audit not installed — "
            "pip install pip-audit && pip-audit  "
            "(recommended for a security toolchain)",
            file=sys.stderr,
        )
        return
    # Installed: leave deep audit to `pip-audit` / engine doctor; just confirm presence.
    print("OK: pip-audit importable (run `pip-audit` for a full dependency scan)")


def main(argv: list[str] | None = None) -> int:
    """``mcp-bastion-suite`` entry point."""
    av = list(sys.argv[1:] if argv is None else argv)

    if not av or av[0] in ("--help", "-h"):
        parser = argparse.ArgumentParser(
            prog="mcp-bastion-suite",
            description=(
                "Multi-language connectors for MCP-Bastion. "
                "Security engine always comes from PyPI package mcp-bastion-python."
            ),
        )
        parser.add_argument("--version", "-V", action="store_true", help="Show suite + engine versions")
        parser.add_argument(
            "command",
            nargs="?",
            help="Forwarded to mcp-bastion (validate, scan, redteam, doctor, …)",
        )
        parser.add_argument("args", nargs=argparse.REMAINDER, help="Args for the engine CLI")
        parser.print_help()
        print(
            "\nEngine commands are provided by mcp-bastion-python — "
            "run `mcp-bastion-suite --version` to see the installed engine."
        )
        return 0

    if av[0] in ("--version", "-V"):
        _print_versions()
        return 0

    if av[0] == "doctor":
        return _cmd_doctor(av[1:])

    try:
        bastion_main = engine_cli_main()
    except EngineNotInstalledError as exc:
        print(str(exc), file=sys.stderr)
        return 1

    old = sys.argv
    try:
        sys.argv = [old[0], *av]
        result = bastion_main()
        return int(result or 0)
    except SystemExit as exc:
        return _normalize_system_exit(exc)
    finally:
        sys.argv = old


if __name__ == "__main__":
    raise SystemExit(main())
