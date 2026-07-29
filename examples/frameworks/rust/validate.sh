#!/usr/bin/env bash
set -euo pipefail
# Requires: pip install "mcp-bastion-python>=3.3.1,<4" && pip install -e <suite-root>
mcp-bastion-suite --version
mcp-bastion-suite validate --config "$(dirname "$0")/bastion.yaml"
echo "OK: Rust pack policy valid (engine from PyPI)"
