/**
 * TypeScript adapter for mcp-bastion-suite.
 *
 * Security enforcement is NOT reimplemented here. Point sidecarUrl at a
 * process running mcp-bastion-python from PyPI so Bastion upgrades flow
 * automatically on pip install -U / image rebuild.
 */

export type BastionSuiteOptions = {
  /** Path to shared bastion.yaml (same file Java/Go/.NET use). */
  configPath?: string;
  /**
   * URL of the Python Bastion sidecar (mcp-bastion-python).
   * Example: process.env.MCP_BASTION_SIDECAR || "http://127.0.0.1:8000"
   */
  sidecarUrl?: string;
  /** When true, refuse to start if sidecarUrl is empty. */
  requireSidecar?: boolean;
};

export type BastionSuiteHandle = {
  configPath: string;
  sidecarUrl: string;
  engine: "mcp-bastion-python (PyPI)";
};

/**
 * Resolve suite options for wrapping an MCP server.
 * Prefer @mcp-bastion/core wrapWithMcpBastion for in-process rate limits,
 * and always run ML pillars via the PyPI sidecar.
 */
export function createBastionSuite(options: BastionSuiteOptions = {}): BastionSuiteHandle {
  const configPath = options.configPath ?? "bastion.yaml";
  const sidecarUrl = options.sidecarUrl ?? process.env.MCP_BASTION_SIDECAR ?? "";
  if (options.requireSidecar && !sidecarUrl) {
    throw new Error(
      "MCP_BASTION_SIDECAR (or sidecarUrl) is required. " +
        'Start the engine with: pip install "mcp-bastion-python>=3.3.1,<4"',
    );
  }
  return {
    configPath,
    sidecarUrl,
    engine: "mcp-bastion-python (PyPI)",
  };
}

export function engineUpgradeHint(): string {
  return 'pip install -U "mcp-bastion-python>=3.3.1,<4"';
}
