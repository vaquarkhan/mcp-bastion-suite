/**
 * TypeScript demo — resolves suite options against shared bastion.yaml.
 * Full wrapWithMcpBastion: npm i @mcp-bastion/core @modelcontextprotocol/sdk
 */
import { createBastionSuite } from "../../../adapters/typescript/src/index.ts";

const suite = createBastionSuite({
  configPath: new URL("./bastion.yaml", import.meta.url).pathname,
  sidecarUrl: process.env.MCP_BASTION_SIDECAR,
  requireSidecar: false,
});

console.log("engine:", suite.engine);
console.log("config:", suite.configPath);
console.log("sidecar:", suite.sidecarUrl || "(set MCP_BASTION_SIDECAR for prompt/PII)");
console.log("upgrade:", "pip install -U \"mcp-bastion-python>=3.3.1,<4\"");
