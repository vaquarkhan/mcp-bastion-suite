# NestJS example — support desk data

Minimal Nest application context: `BastionService` runs CLI `validate`/`scan`; `SupportDeskService` loads CRM JSON.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"

cd adapters/typescript && npm ci && npm run build
cd ../../examples/frameworks/nestjs
npm install
npm start
```

Optional sidecar: `export MCP_BASTION_SIDECAR=http://127.0.0.1:8000`

Tutorial: [nestjs.md](../../../docs/tutorials/nestjs.md)
