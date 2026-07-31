# Tutorial: Micronaut

**Java adapter + Bastion proxy.** Example: [examples/frameworks/java](../../examples/frameworks/java/).

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
cd examples/frameworks/java
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
```

```java
Assertions.assertEquals(0, new BastionSuite(Path.of("bastion.yaml")).validate());
```

```bash
# Micronaut MCP on :9000
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Install Java adapter from GitHub Packages (when published): `io.github.vaquarkhan:mcp-bastion-suite` — see [DOWNLOADS.md](../DOWNLOADS.md). Overview: [java.md](java.md).
