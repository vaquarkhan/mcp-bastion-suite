# Tutorial: FastAPI + MCP

Keep Bastion on the **MCP tool path** with PyPI engine + shared policy.

```bash
pip install "mcp-bastion-python>=4.0.0,<5" "mcp-bastion-python[dashboard]"
mcp-bastion-suite validate --config examples/frameworks/python/bastion.yaml
mcp-bastion-suite serve --config examples/frameworks/python/bastion.yaml --http 8080
mcp-bastion-suite dashboard --port 7000
```

Use `examples/_shared/data/tools.json` as the catalog for `scan`. See [INTEGRATION_MODELS](https://github.com/vaquarkhan/MCP-Bastion/blob/main/docs/INTEGRATION_MODELS.md).
