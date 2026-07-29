/**
 * NestJS bootstrap sketch — wire into NestFactory.create(...) main.ts.
 *
 * Dev (this monorepo):
 *   npm install ../../../adapters/typescript
 * After GitHub Packages publish:
 *   npm install @vaquarkhan/mcp-bastion-suite
 *
 * Optional in-process wrap (engine package, separate from this suite):
 *   npm install @mcp-bastion/core   # if published
 *   or: npm install /path/to/MCP-Bastion/packages/core
 *   https://github.com/vaquarkhan/MCP-Bastion/tree/main/packages/core
 */
import { createBastionSuite } from "@vaquarkhan/mcp-bastion-suite";

export function resolveBastion() {
  return createBastionSuite({
    configPath: process.env.BASTION_CONFIG || "bastion.yaml",
    sidecarUrl: process.env.MCP_BASTION_SIDECAR,
    requireSidecar: true,
  });
}

// In main.ts:
// const bastion = resolveBastion();
// import { wrapWithMcpBastion } from "@mcp-bastion/core";
// wrapWithMcpBastion(mcpServer, { sidecarUrl: bastion.sidecarUrl, enablePromptGuard: true, ... });
