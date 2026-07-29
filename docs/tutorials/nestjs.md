# Tutorial: NestJS

**Example:** [examples/frameworks/nestjs](../../examples/frameworks/nestjs/) · Data: `cust_1001`, tickets in `data/support_desk.json`.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
cd examples/frameworks/nestjs
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
export MCP_BASTION_SIDECAR=http://127.0.0.1:8000
```

In Nest `main.ts`, resolve suite options then wrap MCP handlers:

```typescript
import { createBastionSuite } from "@vaquarkhan/mcp-bastion-suite";
// or relative: ../../../adapters/typescript/src/index.ts

const bastion = createBastionSuite({
  configPath: process.env.BASTION_CONFIG || "bastion.yaml",
  sidecarUrl: process.env.MCP_BASTION_SIDECAR,
  requireSidecar: true,
});
// wrapWithMcpBastion(server, { sidecarUrl: bastion.sidecarUrl, enablePromptGuard: true, ... })
```

Register tools that read `data/support_desk.json` (`get_customer`, `list_tickets`). See [typescript.md](typescript.md) for attack samples.
