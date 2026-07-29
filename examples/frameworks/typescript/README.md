# TypeScript — support desk sample

Loads [`data/support_desk.json`](./data/support_desk.json). Bastion engine stays on PyPI (sidecar).

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
export MCP_BASTION_SIDECAR=http://127.0.0.1:8000
npx --yes tsx server.ts
```

Expected console: customer `cust_1001` (Amina Hassan) and her open tickets.

For full MCP wrap, use `@mcp-bastion/core` + `wrapWithMcpBastion` with `sidecarUrl` — see [typescript tutorial](../../../docs/tutorials/typescript.md).
