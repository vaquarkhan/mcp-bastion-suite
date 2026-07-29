# Tutorial: Express

Same pattern as TypeScript: shared `bastion.yaml` + PyPI sidecar + optional `@mcp-bastion/core`.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
cp examples/frameworks/typescript/bastion.yaml .
mcp-bastion-suite validate --config bastion.yaml
export MCP_BASTION_SIDECAR=http://127.0.0.1:8000
```

In your Express bootstrap (or MCP stdio entrypoint), resolve suite options then wrap the MCP `Server` before registering tools — see [typescript.md](typescript.md).

Do **not** treat Bastion as an OpenAI base-URL swap; put it on the **MCP tool path**.  
Example: [examples/frameworks/typescript](../../examples/frameworks/typescript/).
