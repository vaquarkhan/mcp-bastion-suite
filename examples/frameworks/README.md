# Framework example packs

Each pack includes:

- `bastion.yaml` — shared policy (PyPI engine)
- `data/support_desk.json` — sample customers / tickets / orders (demo PII)
- `data/tools.json` — MCP tool catalog for `mcp-bastion-suite scan`
- README + minimal wiring code

| Pack | Stack |
|------|-------|
| [python/](python/) | FastMCP |
| [typescript/](typescript/) | Node / Express-style |
| [nestjs/](nestjs/) | NestJS |
| [java/](java/) | Java / Quarkus |
| [spring-boot/](spring-boot/) | Spring Boot / Spring AI |
| [kotlin/](kotlin/) | Kotlin |
| [go/](go/) | Go |
| [dotnet/](dotnet/) | .NET |
| [rust/](rust/) | Rust via CLI |

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
mcp-bastion-suite validate --config <pack>/bastion.yaml
mkdir -p .bastion/scan
mcp-bastion-suite scan <pack>/data/tools.json --format json -o .bastion/scan/tools.json
```
