"""Minimal FastMCP + Bastion sketch. Engine: mcp-bastion-python (PyPI)."""

from __future__ import annotations

# pip install "mcp-bastion-python>=3.3.1,<4" mcp

try:
    from mcp.server.fastmcp import FastMCP
    from mcp_bastion import build_middleware_from_config
except ImportError as exc:  # pragma: no cover
    raise SystemExit(
        'Install engine: pip install "mcp-bastion-python>=3.3.1,<4" mcp'
    ) from exc

mcp = FastMCP("bastion-suite-python-demo")

# Shared suite policy — same file other languages use.
middleware = build_middleware_from_config("bastion.yaml")


@mcp.tool()
def echo(text: str) -> str:
    """Echo text (protected by Bastion when middleware is wired)."""
    return text


if __name__ == "__main__":
    # Wire `middleware` into your FastMCP/SDK request path per MCP-Bastion docs.
    # Validate anytime: mcp-bastion-suite validate --config bastion.yaml
    print("Policy loaded. Run: mcp-bastion-suite validate --config bastion.yaml")
    print("Middleware ready:", type(middleware).__name__)
    mcp.run()
