# Spring Boot example

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
mcp-bastion-suite validate --config bastion.yaml
# Start Spring MCP on :9000, then:
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

CI snippet: fail the build if `new BastionSuite(Path.of("bastion.yaml")).validate() != 0`.

Tutorial: [docs/tutorials/spring-boot.md](../../../docs/tutorials/spring-boot.md) · [spring-ai.md](../../../docs/tutorials/spring-ai.md)
