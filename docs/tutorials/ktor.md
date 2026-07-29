# Tutorial: Ktor

Kotlin HTTP/MCP via Ktor — same Bastion policy + PyPI engine as other JVM stacks.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
cd examples/frameworks/kotlin
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Validate in tests with `BastionSuite` (Java adapter). Sample customer `cust_1003`. See [kotlin.md](kotlin.md).
