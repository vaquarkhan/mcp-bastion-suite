# MCP Bastion Suite

> **Multi-language MCP-Bastion connectors.** One shared `bastion.yaml`. Native adapters for Node, Java, Go, and .NET. **Security engine always from PyPI:** [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/).

[![PyPI engine](https://img.shields.io/pypi/v/mcp-bastion-python?label=engine)](https://pypi.org/project/mcp-bastion-python/)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

## What this is

| Repo | Role |
|------|------|
| **[MCP-Bastion](https://github.com/vaquarkhan/MCP-Bastion)** | Security engine on **[PyPI](https://pypi.org/project/mcp-bastion-python/)** — Scan → Test → Enforce, middleware, dashboard |
| **This repo (`mcp-bastion-suite`)** | Connectors — shared `bastion.yaml`, language adapters, tutorials, examples, Docker, GitHub Action |

**This repo never vendors Bastion source.** When [MCP-Bastion](https://github.com/vaquarkhan/MCP-Bastion) publishes to PyPI, upgrades here pick it up via the version range in `pyproject.toml`. Details: [docs/PYPI_ENGINE.md](docs/PYPI_ENGINE.md).

```
Native adapters (TypeScript │ Java │ Go │ .NET │ YAML/CLI)
                    ↓
              bastion.yaml  (shared policy)
                    ↓
         mcp-bastion-suite CLI / sidecar / proxy
                    ↓
     mcp-bastion-python  ←── pip / PyPI ONLY
                    ↓
          Your MCP server (any language)
```

## Install

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e .

mcp-bastion-suite --version
mcp-bastion-suite doctor
mcp-bastion-suite validate --config bastion.yaml.example
```

Full install matrix: **[docs/DOWNLOADS.md](docs/DOWNLOADS.md)**

## Quick start

```bash
cp bastion.yaml.example bastion.yaml
mcp-bastion-suite validate --config bastion.yaml
```

Then pick your language tutorial below.

## Language support

| Language | Adapter / path | Tutorial | Example |
|----------|----------------|----------|---------|
| **Any (YAML)** | `mcp-bastion-suite` CLI | [yaml](docs/tutorials/yaml.md) | [examples/declarative](examples/declarative/) |
| **Python** | PyPI engine direct | [python](docs/tutorials/python.md) · [FastMCP](docs/tutorials/fastmcp.md) · [FastAPI](docs/tutorials/fastapi.md) | [examples/frameworks/python](examples/frameworks/python/) |
| **TypeScript** | `adapters/typescript` | [typescript](docs/tutorials/typescript.md) · [NestJS](docs/tutorials/nestjs.md) · [Express](docs/tutorials/express.md) | [examples/frameworks/typescript](examples/frameworks/typescript/) |
| **Java** | `adapters/java` | [java](docs/tutorials/java.md) · [Spring Boot](docs/tutorials/spring-boot.md) · [Spring AI](docs/tutorials/spring-ai.md) · [Quarkus](docs/tutorials/quarkus.md) | [examples/frameworks/java](examples/frameworks/java/) · [spring-boot](examples/frameworks/spring-boot/) |
| **Kotlin** | `adapters/java` | [kotlin](docs/tutorials/kotlin.md) | [examples/frameworks/kotlin](examples/frameworks/kotlin/) |
| **Go** | `adapters/go` | [go](docs/tutorials/go.md) | [examples/frameworks/go](examples/frameworks/go/) |
| **.NET** | `adapters/dotnet` | [dotnet](docs/tutorials/dotnet.md) | [examples/frameworks/dotnet](examples/frameworks/dotnet/) |
| **Rust** | YAML + CLI | [rust](docs/tutorials/rust.md) | [examples/frameworks/rust](examples/frameworks/rust/) |
| **Third-party MCP** | Proxy via PyPI engine | [proxy](docs/tutorials/proxy.md) | — |

Full index: **[docs/tutorials/README.md](docs/tutorials/README.md)** · Architecture: **[docs/MULTI_LANGUAGE.md](docs/MULTI_LANGUAGE.md)**

## Docs

| Doc | Purpose |
|-----|---------|
| [docs/QUICK_START.md](docs/QUICK_START.md) | First green run |
| [docs/DOWNLOADS.md](docs/DOWNLOADS.md) | Install commands for every language |
| [docs/tutorials/](docs/tutorials/) | Per-language walkthroughs |
| [docs/MULTI_LANGUAGE.md](docs/MULTI_LANGUAGE.md) | Architecture and adoption paths |
| [docs/PYPI_ENGINE.md](docs/PYPI_ENGINE.md) | How Bastion updates flow from PyPI |
| [examples/](examples/) | Runnable packs per language |

Engine docs: [MCP-Bastion](https://github.com/vaquarkhan/MCP-Bastion#readme)

## Docker / CI

```bash
docker build -t mcp-bastion-suite:local .
docker run --rm -v "$PWD":/work -w /work mcp-bastion-suite:local \
  validate --config bastion.yaml
```

```yaml
- uses: vaquarkhan/mcp-bastion-suite@main
  with:
    command: validate
    config: bastion.yaml
```

## Upgrade the engine

```bash
pip install -U "mcp-bastion-python>=3.3.1,<4"
mcp-bastion-suite --version
```

No adapter rewrite needed for compatible Bastion minors inside the declared range.
