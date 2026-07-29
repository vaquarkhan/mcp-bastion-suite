# Tutorial: NestJS

**Example:** [examples/frameworks/nestjs](../../examples/frameworks/nestjs/) · Data: `cust_1001`, tickets in `data/support_desk.json`.

> **Stub pack:** this folder has policy + CRM data + [`bootstrap.sketch.ts`](../../examples/frameworks/nestjs/bootstrap.sketch.ts) — not a full Nest app. Wire the sketch into your own `main.ts`.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
cd examples/frameworks/nestjs
mcp-bastion-suite validate --config bastion.yaml
mkdir -p .bastion/scan
mcp-bastion-suite scan data/tools.json --format json -o .bastion/scan/tools.json
export MCP_BASTION_SIDECAR=http://127.0.0.1:8000
```

Install the suite adapter (`file:` from this repo, or GitHub Packages after publish):

```bash
npm install ../../../adapters/typescript
# After publish: npm install @vaquarkhan/mcp-bastion-suite
```

In Nest `main.ts`, resolve suite options then wrap MCP handlers:

```typescript
import { createBastionSuite } from "@vaquarkhan/mcp-bastion-suite";

const bastion = createBastionSuite({
  configPath: process.env.BASTION_CONFIG || "bastion.yaml",
  sidecarUrl: process.env.MCP_BASTION_SIDECAR,
  requireSidecar: true,
});
// Optional: wrapWithMcpBastion from @mcp-bastion/core (engine package —
// install from MCP-Bastion packages/core if not on public npm yet)
```

Register tools that read `data/support_desk.json` (`get_customer`, `list_tickets`). See [typescript.md](typescript.md) for attack samples.
