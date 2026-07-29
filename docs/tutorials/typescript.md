# Tutorial: TypeScript / Node MCP

Protect a Node MCP server. Rate limits can run in-process via `@mcp-bastion/core`; prompt/PII use the **PyPI sidecar** (`mcp-bastion-python`).

## 1. Install engine (PyPI) + suite

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e .
export MCP_BASTION_SIDECAR=http://127.0.0.1:8000
# Start sidecar/serve from the PyPI package (see MCP-Bastion SETUP_GUIDE)
```

## 2. Suite adapter (shared policy)

```bash
cd adapters/typescript && npm install
```

```typescript
import { createBastionSuite } from "../../adapters/typescript/src/index.ts";

const suite = createBastionSuite({
  configPath: "bastion.yaml",
  sidecarUrl: process.env.MCP_BASTION_SIDECAR,
  requireSidecar: true,
});
console.log(suite.engine, suite.configPath);
```

## 3. Wrap the MCP SDK server

```bash
npm install @modelcontextprotocol/sdk @mcp-bastion/core
```

```typescript
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { wrapWithMcpBastion } from "@mcp-bastion/core";

const server = new Server({ name: "demo-ts", version: "0.1.0" });

wrapWithMcpBastion(server, {
  enableRateLimit: true,
  maxIterations: 15,
  timeoutMs: 60_000,
  sidecarUrl: process.env.MCP_BASTION_SIDECAR || "",
  enablePromptGuard: !!process.env.MCP_BASTION_SIDECAR,
  enablePiiRedaction: !!process.env.MCP_BASTION_SIDECAR,
});
```

## 4. Validate policy

```bash
mcp-bastion-suite validate --config examples/frameworks/typescript/bastion.yaml
```

## Upgrade engine

```bash
pip install -U "mcp-bastion-python>=3.3.1,<4"
# Restart sidecar — no TypeScript republish required for compatible minors
```

Example: [examples/frameworks/typescript](../../examples/frameworks/typescript/) · Also: [nestjs.md](nestjs.md) · [express.md](express.md).
