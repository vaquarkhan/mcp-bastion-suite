# TypeScript / Node example

Shared `bastion.yaml` + suite adapter + PyPI sidecar for ML pillars.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e ../../..
mcp-bastion-suite validate --config bastion.yaml

export MCP_BASTION_SIDECAR=http://127.0.0.1:8000
# Start Bastion sidecar from the PyPI package, then:
npx --yes tsx server.ts
```

Tutorial: [docs/tutorials/typescript.md](../../../docs/tutorials/typescript.md)
