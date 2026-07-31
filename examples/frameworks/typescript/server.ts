/**
 * Support-desk TypeScript demo — loads real sample customers/tickets.
 *
 *   pip install "mcp-bastion-python>=4.0.0,<5"
 *   pip install -e <suite-root>   # or git+…mcp-bastion-suite
 *   npm install
 *   mkdir -p .bastion/scan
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

const outScan = join(here, ".bastion", "scan", "tools.json");

console.log("version:", await suite.version());
console.log("validate exit:", await suite.validate());
const scan = await suite.scan(join(here, "data", "tools.json"), {
  format: "json",
  output: outScan,
});
console.log("scan exit (1 often = high findings):", scan.exitCode);
console.log("sidecar:", suite.sidecarUrl || "(set MCP_BASTION_SIDECAR for ML pillars / wrap)");
console.log("sample customer:", getCustomer("cust_1001"));
console.log("open tickets:", listTickets("cust_1001", "open"));
console.log("upgrade:", "pip install -U \"mcp-bastion-python>=4.0.0,<5\"");
