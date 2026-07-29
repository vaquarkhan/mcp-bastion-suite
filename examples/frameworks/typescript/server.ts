/**
 * Support-desk TypeScript demo — loads real sample customers/tickets.
 *
 * From this repo (dev):
 *   npm install ../../../adapters/typescript
 * Or after publish:
 *   npm install @vaquarkhan/mcp-bastion-suite
 *
 *   pip install "mcp-bastion-python>=3.3.1,<4"
 *   mkdir -p .bastion/scan
 *   mcp-bastion-suite validate --config bastion.yaml
 *   mcp-bastion-suite scan data/tools.json --format json -o .bastion/scan/tools.json
 *   npx --yes tsx server.ts
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createBastionSuite } from "@vaquarkhan/mcp-bastion-suite";

const here = dirname(fileURLToPath(import.meta.url));
const desk = JSON.parse(readFileSync(join(here, "data", "support_desk.json"), "utf8"));

const suite = createBastionSuite({
  configPath: join(here, "bastion.yaml"),
  sidecarUrl: process.env.MCP_BASTION_SIDECAR,
  requireSidecar: false,
});

export function getCustomer(customerId: string) {
  return desk.customers.find((c: { id: string }) => c.id === customerId) ?? { error: "not_found" };
}

export function listTickets(customerId: string, status = "any") {
  let rows = desk.tickets.filter((t: { customer_id: string }) => t.customer_id === customerId);
  if (status !== "any") rows = rows.filter((t: { status: string }) => t.status === status);
  return rows;
}

console.log("engine:", suite.engine);
console.log("config:", suite.configPath);
console.log("sidecar:", suite.sidecarUrl || "(set MCP_BASTION_SIDECAR for ML pillars)");
console.log("sample customer:", getCustomer("cust_1001"));
console.log("open tickets:", listTickets("cust_1001", "open"));
console.log("upgrade:", "pip install -U \"mcp-bastion-python>=3.3.1,<4\"");
