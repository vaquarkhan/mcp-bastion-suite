# Tutorial: Quarkus

Same Java adapter + PyPI proxy pattern as Spring.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
cp examples/frameworks/java/bastion.yaml .
mcp-bastion-suite validate --config bastion.yaml
```

Run Quarkus MCP on loopback, then:

```bash
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Optional Quarkus test:

```java
@BeforeAll
static void bastionPolicy() throws Exception {
  assertEquals(0, new BastionSuite(Path.of("bastion.yaml")).validate());
}
```

Example: [examples/frameworks/java](../../examples/frameworks/java/).
