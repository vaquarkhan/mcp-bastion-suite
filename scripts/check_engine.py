#!/usr/bin/env python3
"""Print installed PyPI engine version (fails if vendored expectation broken)."""

from __future__ import annotations

from importlib.metadata import version

print("mcp-bastion-python", version("mcp-bastion-python"))
print("source: https://pypi.org/project/mcp-bastion-python/")
