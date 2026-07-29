# Tutorial: Fastify

**Same stack as TypeScript.** Example data: [examples/frameworks/typescript](../../examples/frameworks/typescript/).

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
cd examples/frameworks/typescript
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
export MCP_BASTION_SIDECAR=http://127.0.0.1:8000
```

Wire Fastify (or stdio MCP) with `createBastionSuite` + `@mcp-bastion/core` `wrapWithMcpBastion` — see [typescript.md](typescript.md).

Smoke IDs: `cust_1001`, `tkt_9001`. Engine upgrades via PyPI only.
