# Tutorial: Third-party MCP via Bastion proxy

When you **cannot fork** the MCP server (GitHub MCP, filesystem, Slack, vendor servers), put Bastion in front. Engine = PyPI `mcp-bastion-python`.

```text
Client (Cursor / Claude / agent)
        ↓
Bastion proxy  ←  bastion.yaml  ←  mcp-bastion-suite / mcp-bastion (PyPI)
        ↓
Upstream MCP (loopback only)
```

## Steps

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e .
cp bastion.yaml.example bastion.yaml
mcp-bastion-suite validate --config bastion.yaml

# Terminal 1 — upstream on loopback
# your-mcp-server --port 9000

# Terminal 2 — Bastion boundary
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Point clients at `http://127.0.0.1:8080` (or your deployed Bastion host). Enable `edge_auth` / `agent_iam` in `bastion.yaml` for production — see [MCP-Bastion GATEWAY_BOUNDARY](https://github.com/vaquarkhan/MCP-Bastion/blob/main/docs/GATEWAY_BOUNDARY.md).

Language adapters still use the **same** `bastion.yaml` for validate/doctor in CI.
