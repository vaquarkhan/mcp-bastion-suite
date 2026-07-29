# Tutorial: Spring AI

Spring AI agents that call MCP tools should talk to a **Bastion-protected MCP endpoint**, not the raw upstream.

## Pattern

```text
Spring AI agent  →  Bastion proxy (mcp-bastion-python / PyPI)
                 →  Your MCP server (Java / Python / Node)
```

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Configure the Spring AI MCP client base URL / transport to `http://127.0.0.1:8080` (or your deployed Bastion host).

Validate policy in CI with the Java adapter ([java.md](java.md)).  
Example: [examples/frameworks/spring-boot](../../examples/frameworks/spring-boot/).
