"""mcp-bastion-suite — multi-language connectors over mcp-bastion-python (PyPI)."""

from __future__ import annotations

__version__ = "0.2.0"

__all__ = ["__version__", "engine_version"]


def engine_version() -> str:
    """Return installed mcp-bastion-python version (from PyPI install)."""
    from mcp_bastion_suite.engine import get_engine_version

    return get_engine_version()
