# Tutorial: Spring Boot

**Example:** [examples/frameworks/spring-boot](../../examples/frameworks/spring-boot/) · Sample IDs in `data/support_desk.json`.

## Steps

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
cd adapters/java && mvn -DskipTests install
cd ../../examples/frameworks/spring-boot
mvn -q spring-boot:run
```

On startup the app validates `bastion.yaml`, scans `data/tools.json`, and prints customer `cust_1001`.

### Bastion proxy in front of a Spring MCP server

```bash
# Terminal 1: Spring MCP with get_customer / list_tickets on :9000
# Terminal 2:
mcp-bastion-suite serve --config bastion.yaml \
  --proxy http://127.0.0.1:9000/mcp --http 8080
```

### CI gate

```java
Assertions.assertEquals(0, new BastionSuite(Path.of("bastion.yaml")).validate());
```

Also: [spring-ai.md](spring-ai.md) · [java.md](java.md)
