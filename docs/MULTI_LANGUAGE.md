# Multi-language adoption (mcp-bastion-suite)

**mcp-bastion-suite** is the multi-language connector layer on top of [MCP-Bastion](https://github.com/vaquarkhan/MCP-Bastion) / [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/) (PyPI). Non-Python teams share `bastion.yaml` and native adapters; the engine is never vendored.

![Architecture](./images/architecture-suite.svg)

## Architecture

```
┌──────────────────────────────────────────────────────────────────────┐
│  Native adapters (this repo)                                           │
│  TypeScript │ Java │ Go │ .NET │ YAML/CLI │ Rust via CLI               │
└────────────────────────────┬───────────────────────────────────────────┘
                             ▼
                      bastion.yaml  (shared policy)
                             ▼
              mcp-bastion-suite CLI  / sidecar / proxy
                             ▼
              mcp-bastion-python  ←── pip / PyPI (MCP-Bastion releases)
                             ▼
     MCP server (Spring, Nest, FastAPI, .NET, Rust, Go, …)
```

![Multi-language](./images/multi-language-suite.svg)

Realistic CRM sample data for every pack: [examples/_shared/data](../examples/_shared/data/).

## Same Bastion features — every language

Validate, scan, red-team, dashboard, and runtime enforce are implemented by **mcp-bastion-python**. This suite unlocks that stack for TypeScript, Java, Go, .NET, Rust via shared policy + adapters that talk to the PyPI engine.

```bash
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan tools.json
mcp-bastion-suite doctor
```

## Paths to adoption

| Audience | How to protect | Tutorial | Example |
|----------|----------------|----------|---------|
| Any language | YAML + CLI | [tutorials/yaml.md](tutorials/yaml.md) | [examples/declarative](../examples/declarative/) |
| Python / FastMCP | In-process middleware | [tutorials/python.md](tutorials/python.md) | [examples/frameworks/python](../examples/frameworks/python/) |
| NestJS / Express / TS | Sidecar + adapter | [tutorials/typescript.md](tutorials/typescript.md) | [examples/frameworks/typescript](../examples/frameworks/typescript/) |
| Spring Boot / Spring AI | Proxy + Java adapter | [tutorials/spring-boot.md](tutorials/spring-boot.md) | [examples/frameworks/spring-boot](../examples/frameworks/spring-boot/) |
| Quarkus / Java | Proxy + Java adapter | [tutorials/java.md](tutorials/java.md) | [examples/frameworks/java](../examples/frameworks/java/) |
| Kotlin | Java adapter | [tutorials/kotlin.md](tutorials/kotlin.md) | [examples/frameworks/kotlin](../examples/frameworks/kotlin/) |
| Go | Go adapter + proxy | [tutorials/go.md](tutorials/go.md) | [examples/frameworks/go](../examples/frameworks/go/) |
| .NET | .NET adapter + proxy | [tutorials/dotnet.md](tutorials/dotnet.md) | [examples/frameworks/dotnet](../examples/frameworks/dotnet/) |
| Rust | YAML + CLI + proxy | [tutorials/rust.md](tutorials/rust.md) | [examples/frameworks/rust](../examples/frameworks/rust/) |
| Third-party MCP | Proxy only | [tutorials/proxy.md](tutorials/proxy.md) | — |

All tutorials: [tutorials/README.md](tutorials/README.md)

## Framework example packs

```bash
mcp-bastion-suite validate --config examples/frameworks/<lang>/bastion.yaml
```

## Docker

```bash
docker build -t mcp-bastion-suite:local .
docker run --rm -v "$PWD":/work -w /work mcp-bastion-suite:local \
  validate --config bastion.yaml
```

Image installs **mcp-bastion-python from PyPI** at build time. See [PYPI_ENGINE.md](PYPI_ENGINE.md).
