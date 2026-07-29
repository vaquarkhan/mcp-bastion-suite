# Tutorial: NestJS

Use the TypeScript adapter + shared `bastion.yaml`. Nest hosts your MCP (or HTTP) surface; Bastion ML pillars run via the **PyPI sidecar**.

## Steps

1. Install engine: `pip install "mcp-bastion-python>=3.3.1,<4"`
2. Copy policy: `cp examples/frameworks/nestjs/bastion.yaml .`
3. Validate: `mcp-bastion-suite validate --config bastion.yaml`
4. Set `MCP_BASTION_SIDECAR` and start the sidecar from the PyPI package
5. In Nest bootstrap, call `createBastionSuite({ configPath: "bastion.yaml", sidecarUrl: process.env.MCP_BASTION_SIDECAR, requireSidecar: true })` and wrap your MCP handlers with `@mcp-bastion/core` as in [typescript.md](typescript.md)

```typescript
// main.ts (sketch)
import { createBastionSuite } from "@vaquarkhan/mcp-bastion-suite";

async function bootstrap() {
  const suite = createBastionSuite({
    configPath: process.env.BASTION_CONFIG || "bastion.yaml",
    sidecarUrl: process.env.MCP_BASTION_SIDECAR,
    requireSidecar: true,
  });
  // Wire suite.sidecarUrl into wrapWithMcpBastion(...)
}
```

Example: [examples/frameworks/nestjs](../../examples/frameworks/nestjs/).
