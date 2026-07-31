# Framework example packs

Each pack includes:

- `bastion.yaml` — shared policy (PyPI engine)
- `data/support_desk.json` — sample customers / tickets / orders (demo PII)
- `data/tools.json` — MCP tool catalog for `mcp-bastion-suite scan`
- README + runnable wiring (Maven / npm / Go / .NET as noted)

| Pack | Stack | Notes |
|------|-------|-------|
| [python/](python/) | FastMCP | Runnable sample |
| [typescript/](typescript/) | Node | Runnable (`npm install` + `tsx`) |
| [nestjs/](nestjs/) | NestJS | Runnable Nest app context |
| [java/](java/) | Java | Runnable Maven (`mvn exec:java`) |
| [spring-boot/](spring-boot/) | Spring Boot | Runnable (`mvn spring-boot:run`) |
| [kotlin/](kotlin/) | Kotlin | Runnable Maven |
| [go/](go/) | Go | Runnable with local `replace` |
| [dotnet/](dotnet/) | .NET | Sample with project reference |
| [rust/](rust/) | Rust via CLI | CLI / YAML only |

JVM examples need the adapter in the local Maven repo first:

```bash
cd adapters/java && mvn -DskipTests install
```

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
mcp-bastion-suite validate --config <pack>/bastion.yaml
mkdir -p .bastion/scan
mcp-bastion-suite scan <pack>/data/tools.json --format json -o .bastion/scan/tools.json
```
