#!/usr/bin/env bash
set -euo pipefail
# Requires: pip install "mcp-bastion-python>=4.0.0,<5" && pip install -e <suite-root>
mcp-bastion-suite --version
mcp-bastion-suite validate --config "$(dirname "$0")/bastion.yaml"
echo "OK: Rust pack policy valid (engine from PyPI)"
