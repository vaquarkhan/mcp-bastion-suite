# Tutorial: Java

The Java adapter shells out to `mcp-bastion-suite`, which uses **mcp-bastion-python** from PyPI. Runtime enforcement for non-Python MCP servers typically uses the Bastion **proxy/sidecar**; Java validates policy and drives CLI workflows natively.

## 1. Install PyPI engine + suite CLI

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e .
mcp-bastion-suite --version
```

## 2. Build the adapter

```bash
cd adapters/java
mvn -q -DskipTests package
```

## 3. Use from Java

```java
import io.github.vaquarkhan.mcpbastionsuite.BastionSuite;
import java.nio.file.Path;

BastionSuite suite = new BastionSuite(Path.of("bastion.yaml"));
int code = suite.validate();
System.out.println(suite.versionOutput());
System.out.println(BastionSuite.engineUpgradeHint());
```

## 4. Protect a Java MCP server

1. Run upstream MCP (your Spring / Quarkus / custom server) on loopback.
2. Run Bastion proxy from PyPI:

```bash
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

3. Point MCP clients at the Bastion listener (`8080`), not the upstream directly.

Example: [examples/frameworks/java](../../examples/frameworks/java/) · [spring-boot.md](spring-boot.md) · [quarkus.md](quarkus.md).
