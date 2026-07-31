# Tutorial: Express

Same pattern as TypeScript: shared `bastion.yaml` + PyPI sidecar + sample CRM data.

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
cd examples/frameworks/typescript
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
export MCP_BASTION_SIDECAR=http://127.0.0.1:8000
npx --yes tsx server.ts
```

Wire Express (or stdio MCP entry) with `wrapWithMcpBastion` — see [typescript.md](typescript.md). Do **not** use Bastion as an OpenAI base-URL swap; keep it on the MCP tool path.
