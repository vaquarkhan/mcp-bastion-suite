# Tutorial: Spring Boot

**Example:** [examples/frameworks/spring-boot](../../examples/frameworks/spring-boot/) · Sample IDs in `data/support_desk.json`.

## Steps

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
cd examples/frameworks/spring-boot
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
```

### Bastion proxy in front of Spring MCP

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

### Smoke with real data

After proxy is up, call tool `get_customer` with `{"customer_id":"cust_1001"}` through Bastion — expect PII handling per `bastion.yaml`.

Also: [spring-ai.md](spring-ai.md) · [java.md](java.md)
