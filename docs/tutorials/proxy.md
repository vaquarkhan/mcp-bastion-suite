# Tutorial: Third-party MCP via Bastion proxy

When you cannot fork the server, put Bastion in front. Engine = PyPI.

```text
Client → Bastion proxy (bastion.yaml) → Upstream MCP (loopback)
```

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
cp bastion.yaml.example bastion.yaml
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan examples/_shared/data/tools.json

# upstream on :9000, Bastion on :8080
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Enable `edge_auth` / `agent_iam` for production — [GATEWAY_BOUNDARY](https://github.com/vaquarkhan/MCP-Bastion/blob/main/docs/GATEWAY_BOUNDARY.md).
