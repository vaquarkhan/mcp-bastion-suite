"""Resolve the PyPI mcp-bastion-python engine — never vendored in this repo."""

from __future__ import annotations

from importlib.metadata import PackageNotFoundError, version

ENGINE_DIST = "mcp-bastion-python"
ENGINE_IMPORT = "mcp_bastion"

_INSTALL_HINT = (
    "The Bastion engine must come from PyPI (not vendored in this repo):\n"
    '  pip install "mcp-bastion-python>=3.3.1,<4"\n'
    '  pip install "mcp-bastion-suite"\n'
    "See https://pypi.org/project/mcp-bastion-python/"
)


class EngineNotInstalledError(ImportError):
    """Raised when mcp-bastion-python is missing from the environment."""


def get_engine_version() -> str:
    """Installed distribution version of mcp-bastion-python."""
    try:
        return version(ENGINE_DIST)
    except PackageNotFoundError:
        try:
            import mcp_bastion

            return getattr(mcp_bastion, "__version__", "unknown")
        except ImportError as exc:
            raise EngineNotInstalledError(_INSTALL_HINT) from exc


def require_engine() -> None:
    """Import-check the engine; raise with install hint if absent."""
    try:
        __import__(ENGINE_IMPORT)
    except ImportError as exc:
        raise EngineNotInstalledError(_INSTALL_HINT) from exc


def engine_cli_main():
    """Return mcp_bastion.cli.main from the PyPI package."""
    require_engine()
    from mcp_bastion.cli import main as bastion_main

    return bastion_main
