# Tutorial: NestJS

**Example:** [examples/frameworks/nestjs](../../examples/frameworks/nestjs/) · Data: `cust_1001`, tickets in `data/support_desk.json`.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
cd adapters/typescript && npm ci && npm run build
cd ../../examples/frameworks/nestjs
npm install
mkdir -p .bastion/scan
export MCP_BASTION_SIDECAR=http://127.0.0.1:8000   # optional
npm start
```

`BastionService` calls the suite adapter CLI (`validate` / `scan`). `SupportDeskService` reads `data/support_desk.json`. See [typescript.md](typescript.md) for attack samples and optional `@mcp-bastion/core` wrap.
