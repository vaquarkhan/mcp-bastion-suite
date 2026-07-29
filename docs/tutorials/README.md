# Tutorials

Step-by-step guides for protecting MCP servers with **mcp-bastion-suite**.  
The security engine is always [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/) from PyPI — see [PYPI_ENGINE.md](../PYPI_ENGINE.md).

## Start here

1. [QUICK_START.md](../QUICK_START.md) — install engine + suite  
2. [yaml.md](yaml.md) — shared `bastion.yaml` (works for every language)  
3. Your language tutorial below  

## By language

| Language / stack | Tutorial | Example pack |
|------------------|----------|--------------|
| YAML / any | [yaml.md](yaml.md) | [examples/declarative](../../examples/declarative/) |
| Python | [python.md](python.md) | [examples/frameworks/python](../../examples/frameworks/python/) |
| FastMCP | [fastmcp.md](fastmcp.md) | [examples/frameworks/python](../../examples/frameworks/python/) |
| FastAPI | [fastapi.md](fastapi.md) | [examples/frameworks/python](../../examples/frameworks/python/) |
| TypeScript | [typescript.md](typescript.md) | [examples/frameworks/typescript](../../examples/frameworks/typescript/) |
| NestJS | [nestjs.md](nestjs.md) | [examples/frameworks/nestjs](../../examples/frameworks/nestjs/) |
| Express | [express.md](express.md) | [examples/frameworks/typescript](../../examples/frameworks/typescript/) |
| Java | [java.md](java.md) | [examples/frameworks/java](../../examples/frameworks/java/) |
| Spring Boot | [spring-boot.md](spring-boot.md) | [examples/frameworks/spring-boot](../../examples/frameworks/spring-boot/) |
| Spring AI | [spring-ai.md](spring-ai.md) | [examples/frameworks/spring-boot](../../examples/frameworks/spring-boot/) |
| Quarkus | [quarkus.md](quarkus.md) | [examples/frameworks/java](../../examples/frameworks/java/) |
| Kotlin | [kotlin.md](kotlin.md) | [examples/frameworks/kotlin](../../examples/frameworks/kotlin/) |
| Go | [go.md](go.md) | [examples/frameworks/go](../../examples/frameworks/go/) |
| .NET | [dotnet.md](dotnet.md) | [examples/frameworks/dotnet](../../examples/frameworks/dotnet/) |
| Rust | [rust.md](rust.md) | [examples/frameworks/rust](../../examples/frameworks/rust/) |
| Third-party / proxy | [proxy.md](proxy.md) | — |

## Common pattern (all languages)

```text
1. pip install "mcp-bastion-python>=3.3.1,<4"   # engine from PyPI
2. Copy / edit bastion.yaml
3. mcp-bastion-suite validate --config bastion.yaml
4. Wire adapter or sidecar → same policy file
5. pip install -U ... when Bastion releases (no adapter rewrite)
```
