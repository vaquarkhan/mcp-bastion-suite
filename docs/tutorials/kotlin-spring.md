# Tutorial: Kotlin + Spring Boot

Uses the **Java adapter** (`mcp-bastion-suite` on Maven). Example: [examples/frameworks/kotlin](../../examples/frameworks/kotlin/).

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
cd examples/frameworks/kotlin
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
```

```kotlin
val suite = BastionSuite(Path.of("bastion.yaml"))
check(suite.validate() == 0) { BastionSuite.engineUpgradeHint() }
```

```bash
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Point Spring (Kotlin) MCP clients at Bastion `:8080`. See [kotlin.md](kotlin.md) · [spring-boot.md](spring-boot.md).
