# NestJS example — support desk data

> **Stub pack:** policy + CRM data + [`bootstrap.sketch.ts`](./bootstrap.sketch.ts) (not a runnable Nest app). Copy the sketch into your Nest `main.ts`.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
mcp-bastion-suite validate --config bastion.yaml
mkdir -p .bastion/scan
mcp-bastion-suite scan data/tools.json --format json -o .bastion/scan/tools.json
export MCP_BASTION_SIDECAR=http://127.0.0.1:8000

# Suite adapter (monorepo) or after publish: npm install @vaquarkhan/mcp-bastion-suite
npm install ../../../adapters/typescript
```

Tutorial: [nestjs.md](../../../docs/tutorials/nestjs.md)
