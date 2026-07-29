/**
 * NestJS bootstrap sketch — wire into your NestFactory.create(...) main.ts.
 */
import { createBastionSuite } from "../../../adapters/typescript/src/index.ts";

export function resolveBastion() {
  return createBastionSuite({
    configPath: process.env.BASTION_CONFIG || "bastion.yaml",
    sidecarUrl: process.env.MCP_BASTION_SIDECAR,
    requireSidecar: true,
  });
}

// In main.ts:
// const bastion = resolveBastion();
// wrapWithMcpBastion(mcpServer, { sidecarUrl: bastion.sidecarUrl, enablePromptGuard: true, ... });
