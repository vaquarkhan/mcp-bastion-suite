# Tutorial: Kotlin

Uses the **Java adapter**. Sample data: [examples/frameworks/kotlin/data](../../examples/frameworks/kotlin/data/).

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
cd examples/frameworks/kotlin
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
```

```kotlin
val suite = BastionSuite(Path.of("bastion.yaml"))
check(suite.validate() == 0)
println(suite.versionOutput())
```

Proxy pattern + real `get_customer`/`cust_1001`: same as [java.md](java.md).
