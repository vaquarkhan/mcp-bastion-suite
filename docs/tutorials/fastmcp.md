# Tutorial: FastMCP

Protect a [FastMCP](https://github.com/jlowin/fastmcp) server with Bastion from PyPI.

## Install

```bash
pip install "mcp-bastion-python>=3.3.1,<4" mcp
pip install -e .
```

## Wrap the server

```python
from mcp.server.fastmcp import FastMCP
from mcp_bastion import MCPBastionMiddleware, compose_middleware, build_middleware_from_config

mcp = FastMCP("demo-fastmcp")

# Option A: bastion.yaml (recommended for suite multi-language parity)
middleware = build_middleware_from_config("bastion.yaml")

# Option B: code flags
# bastion = MCPBastionMiddleware(enable_prompt_guard=True, enable_pii_redaction=True, enable_rate_limit=True)
# middleware = compose_middleware(bastion)

@mcp.tool()
def echo(text: str) -> str:
    return text

# Register middleware per your FastMCP / SDK version (see MCP-Bastion FastMCP tutorial).
# Validate policy anytime:
#   mcp-bastion-suite validate --config bastion.yaml
```

## Validate + run

```bash
cp examples/frameworks/python/bastion.yaml .
mcp-bastion-suite validate --config bastion.yaml
python server.py   # your FastMCP entrypoint
```

Example pack: [examples/frameworks/python](../../examples/frameworks/python/).
