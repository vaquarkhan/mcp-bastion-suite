# Tutorial: Java

**Engine:** PyPI `mcp-bastion-python` · **Example:** [examples/frameworks/java](../../examples/frameworks/java/)

The Java adapter shells out to `mcp-bastion-suite`. Runtime enforcement uses Bastion **proxy/sidecar**. Sample CRM data: `data/support_desk.json`.

## 1. Install

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
mcp-bastion-suite --version
```

## 2. Validate + scan (CI-friendly)

```bash
cd examples/frameworks/java
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json --format json -o .bastion/scan/tools.json
```

## 3. Java adapter + runnable demo

```bash
cd adapters/java && mvn -q -DskipTests install
cd ../../examples/frameworks/java && mvn -q exec:java
```

```java
import io.github.vaquarkhan.mcpbastionsuite.BastionSuite;
import java.nio.file.Path;

BastionSuite suite = new BastionSuite(Path.of("bastion.yaml"));
System.out.println(suite.versionOutput());
if (suite.validate() != 0) throw new IllegalStateException("policy invalid");
```

## 4. Protect a Java MCP with real tools

Expose tools matching `data/tools.json` (`get_customer`, `list_tickets`, …) on loopback `:9000`, then:

```bash
mcp-bastion-suite serve --config bastion.yaml \
  --proxy http://127.0.0.1:9000/mcp --http 8080
```

Point agents at `:8080`. Try `get_customer` with `cust_1001` — PII should hit Bastion redaction when enabled.

## Related

[spring-boot.md](spring-boot.md) · [spring-ai.md](spring-ai.md) · [quarkus.md](quarkus.md) · [kotlin.md](kotlin.md)
