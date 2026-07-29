# Tutorial: FastAPI + MCP

When your MCP HTTP surface sits on FastAPI (or similar), keep **Bastion on the MCP tool path** using the PyPI engine and shared `bastion.yaml`.

## Install

```bash
pip install "mcp-bastion-python>=3.3.1,<4" "mcp-bastion-python[dashboard]" fastapi uvicorn
pip install -e .
```

## Pattern

1. Load policy: `build_middleware_from_config("bastion.yaml")`.
2. Apply middleware to the MCP JSON-RPC / Streamable HTTP handler — not as a generic “swap OpenAI base URL” gateway.
3. Optionally run `mcp-bastion-suite serve --config bastion.yaml --http 8080` as the Bastion-facing process.

```bash
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite serve --config bastion.yaml --http 8080
```

## Dashboard (optional)

```bash
mcp-bastion-suite dashboard --port 7000
```

See [INTEGRATION_MODELS](https://github.com/vaquarkhan/MCP-Bastion/blob/main/docs/INTEGRATION_MODELS.md) in the engine repo.  
Example: [examples/frameworks/python](../../examples/frameworks/python/).
