import { Injectable } from "@nestjs/common";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createBastionSuite } from "@vaquarkhan/mcp-bastion-suite";

const here = join(dirname(fileURLToPath(import.meta.url)), "..", "..");

@Injectable()
export class BastionService {
  private readonly suite = createBastionSuite({
    configPath: join(here, "bastion.yaml"),
    sidecarUrl: process.env.MCP_BASTION_SIDECAR,
    requireSidecar: false,
  });

  async validateAndScan(): Promise<void> {
    console.log("version:", await this.suite.version());
    const v = await this.suite.validate();
    if (v !== 0) {
      throw new Error(`validate failed: ${v}`);
    }
    const out = join(here, ".bastion", "scan", "tools.json");
    mkdirSync(dirname(out), { recursive: true });
    const scan = await this.suite.scan(join(here, "data", "tools.json"), {
      format: "json",
      output: out,
    });
    console.log("scan exit (1 often = high findings):", scan.exitCode);
  }
}
