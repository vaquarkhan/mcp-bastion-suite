# TypeScript adapter

Uses a **shared `bastion.yaml`** and a **sidecar** powered by [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/) from PyPI.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"   # engine updates flow from PyPI
export MCP_BASTION_SIDECAR=http://127.0.0.1:8000
# start your Bastion sidecar / dashboard / proxy from the PyPI package
```

```ts
import { createBastionSuite } from "@vaquarkhan/mcp-bastion-suite";

const suite = createBastionSuite({
  configPath: "bastion.yaml",
  sidecarUrl: process.env.MCP_BASTION_SIDECAR,
  requireSidecar: true,
});
```

For full `wrapWithMcpBastion`, see `@mcp-bastion/core` in the [MCP-Bastion](https://github.com/vaquarkhan/MCP-Bastion) repo — still back ML features with the PyPI sidecar.
