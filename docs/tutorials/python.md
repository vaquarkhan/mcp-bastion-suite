# Tutorial: Python

Python can use Bastion **in-process** (full pillars) via the PyPI engine.  
The suite CLI still helps with validate / scan / doctor using the same `bastion.yaml`.

## Install

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e .
```

## Policy-as-code

```python
from mcp_bastion import build_middleware_from_config

middleware = build_middleware_from_config("bastion.yaml")
# Wire middleware into your MCP request path
```

## Code flags (no YAML)

```python
from mcp_bastion import MCPBastionMiddleware, compose_middleware

bastion = MCPBastionMiddleware(
    enable_prompt_guard=True,
    enable_pii_redaction=True,
    enable_rate_limit=True,
)
middleware = compose_middleware(bastion)
```

## Suite CLI (same engine)

```bash
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite doctor
```

## Upgrade

```bash
pip install -U "mcp-bastion-python>=3.3.1,<4"
```

Example: [examples/frameworks/python](../../examples/frameworks/python/)  
Also: [fastmcp.md](fastmcp.md) · [fastapi.md](fastapi.md) · engine docs in [MCP-Bastion](https://github.com/vaquarkhan/MCP-Bastion).
