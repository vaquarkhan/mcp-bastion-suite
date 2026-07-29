# Examples

Runnable packs that share one policy shape and always depend on **mcp-bastion-python** from PyPI.

| Pack | Language | Tutorial |
|------|----------|----------|
| [declarative/](declarative/) | Any (YAML/CLI) | [yaml](../docs/tutorials/yaml.md) |
| [frameworks/python/](frameworks/python/) | Python / FastMCP | [python](../docs/tutorials/python.md) · [fastmcp](../docs/tutorials/fastmcp.md) |
| [frameworks/typescript/](frameworks/typescript/) | TypeScript / Express | [typescript](../docs/tutorials/typescript.md) |
| [frameworks/nestjs/](frameworks/nestjs/) | NestJS | [nestjs](../docs/tutorials/nestjs.md) |
| [frameworks/java/](frameworks/java/) | Java / Quarkus | [java](../docs/tutorials/java.md) |
| [frameworks/spring-boot/](frameworks/spring-boot/) | Spring Boot / Spring AI | [spring-boot](../docs/tutorials/spring-boot.md) |
| [frameworks/kotlin/](frameworks/kotlin/) | Kotlin | [kotlin](../docs/tutorials/kotlin.md) |
| [frameworks/go/](frameworks/go/) | Go | [go](../docs/tutorials/go.md) |
| [frameworks/dotnet/](frameworks/dotnet/) | .NET | [dotnet](../docs/tutorials/dotnet.md) |
| [frameworks/rust/](frameworks/rust/) | Rust | [rust](../docs/tutorials/rust.md) |

Validate any pack:

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e .
mcp-bastion-suite validate --config examples/frameworks/<lang>/bastion.yaml
```
