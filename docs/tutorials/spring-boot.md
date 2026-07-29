# Tutorial: Spring Boot

Protect Spring Boot–hosted MCP (or a sidecar MCP process) with shared `bastion.yaml` and the PyPI engine.

## Steps

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e .
cp examples/frameworks/spring-boot/bastion.yaml .
mcp-bastion-suite validate --config bastion.yaml
```

### Option A — Bastion proxy in front of Spring MCP

```bash
# Terminal 1: your Spring MCP on 9000
# Terminal 2:
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

### Option B — CI / preflight from Java

```java
var suite = new BastionSuite(Path.of("bastion.yaml"));
Assertions.assertEquals(0, suite.validate());
```

Wire Maven `exec` or Surefire to fail the build if `validate` is non-zero.

Example: [examples/frameworks/spring-boot](../../examples/frameworks/spring-boot/).  
Spring AI agents: [spring-ai.md](spring-ai.md).
