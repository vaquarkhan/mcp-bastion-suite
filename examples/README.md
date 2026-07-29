# Examples

Runnable packs that share **one policy** and **one CRM dataset**. Engine: PyPI [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/).

![Multi-language](../docs/images/multi-language-suite.jpg)

## Shared sample data

| File | Contents |
|------|----------|
| [`_shared/data/support_desk.json`](_shared/data/support_desk.json) | Customers `cust_1001`…, tickets `tkt_9001`…, orders `ord_55001`…, demo PII, injection samples |
| [`_shared/data/tools.json`](_shared/data/tools.json) | MCP tool schemas for `scan` |

Each framework pack copies this data under its own `data/` folder.

| Pack | Language | Tutorial |
|------|----------|----------|
| [declarative/](declarative/) | Any (YAML/CLI) | [yaml](../docs/tutorials/yaml.md) |
| [frameworks/python/](frameworks/python/) | Python / FastMCP | [python](../docs/tutorials/python.md) |
| [frameworks/typescript/](frameworks/typescript/) | TypeScript | [typescript](../docs/tutorials/typescript.md) |
| [frameworks/nestjs/](frameworks/nestjs/) | NestJS | [nestjs](../docs/tutorials/nestjs.md) |
| [frameworks/java/](frameworks/java/) | Java | [java](../docs/tutorials/java.md) |
| [frameworks/spring-boot/](frameworks/spring-boot/) | Spring Boot | [spring-boot](../docs/tutorials/spring-boot.md) |
| [frameworks/kotlin/](frameworks/kotlin/) | Kotlin | [kotlin](../docs/tutorials/kotlin.md) |
| [frameworks/go/](frameworks/go/) | Go | [go](../docs/tutorials/go.md) |
| [frameworks/dotnet/](frameworks/dotnet/) | .NET | [dotnet](../docs/tutorials/dotnet.md) |
| [frameworks/rust/](frameworks/rust/) | Rust | [rust](../docs/tutorials/rust.md) |

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
mcp-bastion-suite validate --config examples/frameworks/<lang>/bastion.yaml
mcp-bastion-suite scan examples/frameworks/<lang>/data/tools.json
```
