# Framework example packs

Each pack includes:

- `bastion.yaml` — shared policy (PyPI engine)
- `data/support_desk.json` — sample customers / tickets / orders (demo PII)
- `data/tools.json` — MCP tool catalog for `mcp-bastion-suite scan`
- README + minimal wiring code

| Pack | Stack | Notes |
|------|-------|-------|
| [python/](python/) | FastMCP | Runnable sample |
| [typescript/](typescript/) | Node | Runnable (`npm install` + `tsx`) |
| [nestjs/](nestjs/) | NestJS | **Stub** — sketch + data |
| [java/](java/) | Java | Demo source (build via Maven adapter / your app) |
| [spring-boot/](spring-boot/) | Spring Boot / Spring AI | **Stub** — policy + data |
| [kotlin/](kotlin/) | Kotlin | Demo source (not a full Gradle/Maven module) |
| [go/](go/) | Go | Runnable with local `replace` |
| [dotnet/](dotnet/) | .NET | Sample with project reference |
| [rust/](rust/) | Rust via CLI | CLI / YAML only |

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
mcp-bastion-suite validate --config <pack>/bastion.yaml
mkdir -p .bastion/scan
mcp-bastion-suite scan <pack>/data/tools.json --format json -o .bastion/scan/tools.json
```
