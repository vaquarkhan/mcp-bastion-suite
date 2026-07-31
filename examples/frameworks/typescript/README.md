# TypeScript — support desk sample

Loads [`data/support_desk.json`](./data/support_desk.json). Bastion engine stays on PyPI (sidecar).

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
mcp-bastion-suite validate --config bastion.yaml
mkdir -p .bastion/scan
mcp-bastion-suite scan data/tools.json --format json -o .bastion/scan/tools.json

# Link suite adapter from this repo (or npm after publish)
npm install
export MCP_BASTION_SIDECAR=http://127.0.0.1:8000
npx tsx server.ts
```

Expected console: customer `cust_1001` (Amina Hassan) and her open tickets.

For full MCP wrap use `@mcp-bastion/core` from the [MCP-Bastion](https://github.com/vaquarkhan/MCP-Bastion) engine (`packages/core`) — may not be on public npm yet; see [typescript tutorial](../../../docs/tutorials/typescript.md).
