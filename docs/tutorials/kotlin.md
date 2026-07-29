# Tutorial: Kotlin

Use the **Java adapter** (`adapters/java`) from Kotlin. Engine remains PyPI `mcp-bastion-python`.

```kotlin
import io.github.vaquarkhan.mcpbastionsuite.BastionSuite
import java.nio.file.Path

fun main() {
    val suite = BastionSuite(Path.of("bastion.yaml"))
    check(suite.validate() == 0)
    println(suite.versionOutput())
}
```

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
mcp-bastion-suite validate --config examples/frameworks/kotlin/bastion.yaml
# Proxy pattern — same as java.md
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Example: [examples/frameworks/kotlin](../../examples/frameworks/kotlin/).
