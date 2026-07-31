# Java adapter

Delegates to the **PyPI-backed** CLI (`mcp-bastion-suite`). Resolves the binary via `MCP_BASTION_SUITE_CMD`, `.venv`/`venv`, PATH, or `python -m mcp_bastion_suite`.

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
pip install -e ../..   # suite CLI
# Windows tip: set MCP_BASTION_SUITE_CMD=%CD%\.venv\Scripts\mcp-bastion-suite.exe
mvn -q -DskipTests package
```

```java
import io.github.vaquarkhan.mcpbastionsuite.BastionSuite;
import java.nio.file.Path;

BastionSuite suite = new BastionSuite(Path.of("bastion.yaml"));
int v = suite.validate();
var scan = suite.scan(Path.of("data/tools.json"), "json", Path.of(".bastion/scan/tools.json"));
// scan.exitCode() == 1 often means high-severity findings (report may still exist)
System.out.println(suite.versionOutput());
```
