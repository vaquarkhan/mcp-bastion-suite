# TypeScript adapter

Thin **CLI wrapper** around [`mcp-bastion-suite`](https://github.com/vaquarkhan/mcp-bastion-suite) → PyPI [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/). Does not reimplement Scan/Enforce; it shells out like the Java/Go/.NET adapters.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
# Or point at a venv binary:
# export MCP_BASTION_SUITE_CMD="$PWD/.venv/bin/mcp-bastion-suite"   # Windows: .venv\Scripts\mcp-bastion-suite.exe
```

```ts
import { createBastionSuite } from "@vaquarkhan/mcp-bastion-suite";

const suite = createBastionSuite({ configPath: "bastion.yaml" });
await suite.validate();                     // exit code
const scan = await suite.scan("data/tools.json", { format: "json" });
// scan.exitCode === 1 often means high-severity findings (report still written)
console.log(await suite.version());
```

Sidecar URL is optional metadata for `@mcp-bastion/core` wrap (engine package — may need a local MCP-Bastion `packages/core` build if not on npm):

```ts
const suite = createBastionSuite({
  configPath: "bastion.yaml",
  sidecarUrl: process.env.MCP_BASTION_SIDECAR,
  requireSidecar: true,
});
```
