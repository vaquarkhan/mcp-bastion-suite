# Tutorial: Spring AI

Point Spring AI MCP clients at a **Bastion-protected** endpoint.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
cd examples/frameworks/spring-boot
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Configure the Spring AI MCP client to `http://127.0.0.1:8080`. Smoke: tool `get_order` / `ord_55002`. See [spring-boot.md](spring-boot.md).
