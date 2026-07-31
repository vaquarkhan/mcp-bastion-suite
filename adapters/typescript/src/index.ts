/**
 * TypeScript adapter for mcp-bastion-suite.
 *
 * Thin CLI wrapper — security logic stays in PyPI mcp-bastion-python.
 * Resolves the suite binary (PATH, venv, or `python -m mcp_bastion_suite`).
 */

import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { delimiter, join } from "node:path";

export type BastionSuiteOptions = {
  /** Path to shared bastion.yaml (same file Java/Go/.NET use). */
  configPath?: string;
  /**
   * URL of the Python Bastion sidecar (mcp-bastion-python).
   * Used by wrap/@mcp-bastion/core callers — not required for validate/scan CLI.
   */
  sidecarUrl?: string;
  /** When true, refuse to construct if sidecarUrl is empty. */
  requireSidecar?: boolean;
  /**
   * Explicit CLI path/command. Default: resolve via MCP_BASTION_SUITE_CMD,
   * PATH, local .venv / venv, then `python -m mcp_bastion_suite`.
   */
  command?: string | string[];
};

export type CliResult = {
  exitCode: number;
  stdout: string;
  stderr: string;
};

const CLI_HINT =
  "Bastion CLI not found. Install the suite (and engine), then ensure it is on PATH:\n" +
  '  pip install "mcp-bastion-python>=4.0.0,<5"\n' +
  '  pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"\n' +
  "  # or: export MCP_BASTION_SUITE_CMD=/path/to/.venv/bin/mcp-bastion-suite\n" +
  "  # Windows: .venv\\Scripts\\mcp-bastion-suite.exe";

function win(): boolean {
  return process.platform === "win32";
}

function candidateFiles(cwd: string): string[] {
  const names = win()
    ? ["mcp-bastion-suite.exe", "mcp-bastion-suite.cmd"]
    : ["mcp-bastion-suite"];
  const roots = [cwd, process.cwd()];
  const out: string[] = [];
  for (const root of roots) {
    for (const venv of [".venv", "venv"]) {
      const bin = win() ? join(root, venv, "Scripts") : join(root, venv, "bin");
      for (const name of names) {
        out.push(join(bin, name));
      }
    }
  }
  return out;
}

function whichOnPath(name: string): string | undefined {
  const pathEnv = process.env.PATH ?? "";
  const exts = win() ? (process.env.PATHEXT ?? ".EXE;.CMD;.BAT").split(";").filter(Boolean) : [""];
  for (const dir of pathEnv.split(delimiter)) {
    if (!dir) continue;
    for (const ext of exts) {
      const full = join(dir, name + (win() && !name.includes(".") ? ext : ""));
      if (existsSync(full)) return full;
      if (!win() && existsSync(join(dir, name))) return join(dir, name);
    }
  }
  return undefined;
}

/** Resolve argv for spawning the suite CLI (absolute path or python -m). */
export function resolveSuiteCommand(explicit?: string | string[]): string[] {
  if (explicit) {
    return Array.isArray(explicit) ? [...explicit] : [explicit];
  }
  const fromEnv = process.env.MCP_BASTION_SUITE_CMD?.trim();
  if (fromEnv) {
    return fromEnv.split(/\s+/);
  }
  for (const c of candidateFiles(process.cwd())) {
    if (existsSync(c)) return [c];
  }
  const onPath = whichOnPath("mcp-bastion-suite");
  if (onPath) return [onPath];

  const py = win() ? whichOnPath("python") ?? whichOnPath("py") : whichOnPath("python3") ?? whichOnPath("python");
  if (py) return [py, "-m", "mcp_bastion_suite"];
  throw new Error(CLI_HINT);
}

async function runCli(argv: string[], args: string[]): Promise<CliResult> {
  const [file, ...prefix] = argv;
  return new Promise((resolve, reject) => {
    const child = spawn(file, [...prefix, ...args], {
      windowsHide: true,
      shell: false,
    });
    let stdout = "";
    let stderr = "";
    child.stdout?.on("data", (d) => {
      stdout += String(d);
    });
    child.stderr?.on("data", (d) => {
      stderr += String(d);
    });
    child.on("error", (err) => {
      reject(
        new Error(
          `${CLI_HINT}\nUnderlying error: ${err.message}`,
        ),
      );
    });
    child.on("close", (code) => {
      resolve({ exitCode: code ?? 1, stdout, stderr });
    });
  });
}

export class BastionSuite {
  readonly configPath: string;
  readonly sidecarUrl: string;
  readonly engine = "mcp-bastion-python (PyPI)" as const;
  private readonly command: string[];

  constructor(options: BastionSuiteOptions = {}) {
    this.configPath = options.configPath ?? "bastion.yaml";
    this.sidecarUrl = options.sidecarUrl ?? process.env.MCP_BASTION_SIDECAR ?? "";
    if (options.requireSidecar && !this.sidecarUrl) {
      throw new Error(
        "MCP_BASTION_SIDECAR (or sidecarUrl) is required for sidecar-backed wrap. " +
          'Start the engine with: pip install "mcp-bastion-python>=4.0.0,<5"',
      );
    }
    this.command = resolveSuiteCommand(options.command);
  }

  /** Validate policy via the PyPI-backed CLI. Returns process exit code. */
  async validate(): Promise<number> {
    const r = await runCli(this.command, ["validate", "--config", this.configPath]);
    return r.exitCode;
  }

  /**
   * Scan a tool catalog JSON. Exit code 0 = clean/ok; 1 often means high-severity
   * findings (report may still be written). Does not throw on exit 1.
   */
  async scan(
    toolsPath: string,
    opts: { format?: string; output?: string } = {},
  ): Promise<CliResult> {
    const args = ["scan", toolsPath];
    if (opts.format) args.push("--format", opts.format);
    if (opts.output) args.push("-o", opts.output);
    return runCli(this.command, args);
  }

  async doctor(suiteOnly = false): Promise<number> {
    const args = ["doctor"];
    if (suiteOnly) args.push("--suite-only");
    const r = await runCli(this.command, args);
    return r.exitCode;
  }

  async version(): Promise<string> {
    const r = await runCli(this.command, ["--version"]);
    if (r.exitCode !== 0) {
      throw new Error(
        `Bastion CLI --version failed (exit ${r.exitCode}). ${CLI_HINT}\n${r.stdout}${r.stderr}`,
      );
    }
    return (r.stdout + r.stderr).trim();
  }
}

/**
 * Create a suite handle that can validate/scan via CLI and expose sidecar options
 * for @mcp-bastion/core wrap.
 */
export function createBastionSuite(options: BastionSuiteOptions = {}): BastionSuite {
  return new BastionSuite(options);
}

export function engineUpgradeHint(): string {
  return 'pip install -U "mcp-bastion-python>=4.0.0,<5"';
}
