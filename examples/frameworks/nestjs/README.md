# NestJS example

Same policy as TypeScript. Bastion engine from PyPI via sidecar.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
mcp-bastion-suite validate --config bastion.yaml
export MCP_BASTION_SIDECAR=http://127.0.0.1:8000
```

In Nest `main.ts`, call `createBastionSuite({ configPath: "bastion.yaml", sidecarUrl: process.env.MCP_BASTION_SIDECAR, requireSidecar: true })` and pass `sidecarUrl` into `wrapWithMcpBastion`.

See [bootstrap.sketch.ts](./bootstrap.sketch.ts).  
Tutorial: [docs/tutorials/nestjs.md](../../../docs/tutorials/nestjs.md)
