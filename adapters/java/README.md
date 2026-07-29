# Java adapter

Delegates to the **PyPI** CLI (`mcp-bastion-suite` / `mcp-bastion`). Install the engine first:

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e ../..   # suite CLI
mvn -q -DskipTests package
```

```java
import io.github.vaquarkhan.mcpbastionsuite.BastionSuite;
import java.nio.file.Path;

BastionSuite suite = new BastionSuite(Path.of("bastion.yaml"));
suite.validate();
System.out.println(suite.versionOutput());
```

Engine upgrades: `pip install -U "mcp-bastion-python>=3.3.1,<4"` — no Maven republish required for compatible Bastion minors.
