# Language & framework tutorials

Same coverage goal as [mcp-test-suite tutorials](https://github.com/vaquarkhan/mcp-test-suite/blob/init/docs/tutorials/README.md).

**Engine:** [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/) (PyPI)  
**Install matrix:** [DOWNLOADS.md](../DOWNLOADS.md) · **Publish:** [PUBLISHING.md](../PUBLISHING.md)

![Features](../images/features-any-language.jpg)

## Prereq (all tutorials)

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
mcp-bastion-suite --version
```

## Any language

| Tutorial | Audience |
|----------|----------|
| [yaml.md](yaml.md) | Declarative `bastion.yaml` only (CLI / CI) |
| [proxy.md](proxy.md) | Third-party MCP behind Bastion proxy |

## Python

| Tutorial | Stack |
|----------|-------|
| [python.md](python.md) | Overview — YAML + engine API |
| [fastmcp.md](fastmcp.md) | FastMCP stdio servers |
| [fastapi.md](fastapi.md) | FastAPI + MCP |

## TypeScript / Node

| Tutorial | Stack |
|----------|-------|
| [typescript.md](typescript.md) | Overview — suite adapter + sidecar |
| [nestjs.md](nestjs.md) | NestJS |
| [express.md](express.md) | Express |
| [fastify.md](fastify.md) | Fastify |

## Java

| Tutorial | Stack |
|----------|-------|
| [java.md](java.md) | Overview — Maven adapter |
| [spring-boot.md](spring-boot.md) | Spring Boot MCP |
| [spring-ai.md](spring-ai.md) | Spring AI MCP |
| [quarkus.md](quarkus.md) | Quarkus |
| [micronaut.md](micronaut.md) | Micronaut |

## Kotlin

| Tutorial | Stack |
|----------|-------|
| [kotlin.md](kotlin.md) | Overview — Java adapter from Kotlin |
| [kotlin-spring.md](kotlin-spring.md) | Spring Boot (Kotlin) |
| [ktor.md](ktor.md) | Ktor |

## Other languages

| Tutorial | Stack |
|----------|-------|
| [go.md](go.md) | Go module adapter |
| [dotnet.md](dotnet.md) | .NET / NuGet adapter |
| [rust.md](rust.md) | Rust via CLI |

Examples: [../../examples/](../../examples/) · Shared data: `cust_1001`, `tkt_9001`, `ord_55001`
