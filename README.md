# MCP Bastion Suite

<p align="center">
  <img src="./docs/images/hero-banner-suite.jpg" alt="MCP Bastion Suite — multi-language security for MCP servers" width="100%"/>
</p>

> **Multi-language MCP-Bastion security.** One shared `bastion.yaml`. Native adapters for Node, Java, Go, and .NET. **Engine always from PyPI:** [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/).

**Installs (v0.1.0):**
[Python / PyPI engine](https://pypi.org/project/mcp-bastion-python/) ·
[Java / Maven](docs/DOWNLOADS.md#1-java--kotlin--maven-github-packages) ·
[Node / npm](docs/DOWNLOADS.md#2-node--typescript--npm-github-packages) ·
[Go module](docs/DOWNLOADS.md#3-go--module-git-tag) ·
[.NET / NuGet](docs/DOWNLOADS.md#4-net--nuget-github-packages) ·
[Release](https://github.com/vaquarkhan/mcp-bastion-suite/releases/tag/v0.1.0) ·
[Install guide](docs/DOWNLOADS.md) ·
[Tutorials](docs/tutorials/README.md) ·
[Examples](examples/README.md) ·
[Publishing](docs/PUBLISHING.md)

[![PyPI engine](https://img.shields.io/pypi/v/mcp-bastion-python?label=engine)](https://pypi.org/project/mcp-bastion-python/)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Docs](https://img.shields.io/badge/docs-DOWNLOADS.md-0ea5e9)](docs/DOWNLOADS.md)
[![CI](https://img.shields.io/github/actions/workflow/status/vaquarkhan/mcp-bastion-suite/ci.yml?branch=main)](https://github.com/vaquarkhan/mcp-bastion-suite/actions)

## What this is

| Repo | Role |
|------|------|
| **[MCP-Bastion](https://github.com/vaquarkhan/MCP-Bastion)** | Security engine on **[PyPI](https://pypi.org/project/mcp-bastion-python/)** — Scan → Test → Enforce, middleware, dashboard |
| **This repo ([mcp-bastion-suite](https://github.com/vaquarkhan/mcp-bastion-suite))** | Connectors — `bastion.yaml`, language adapters, tutorials, examples, Docker, GitHub Action |

**This repo never vendors Bastion source.** Connectors are thin CLI/sidecar wrappers; security pillars live in [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/). Reproducible images/Actions pin an exact engine via [`requirements/engine.txt`](requirements/engine.txt); library installs may use `>=4.0.0,<5`. See [docs/PYPI_ENGINE.md](docs/PYPI_ENGINE.md).

![Architecture](./docs/images/architecture-suite.jpg)

## Install

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
mcp-bastion-suite --version
mcp-bastion-suite doctor
```

| You use | Install |
|---------|---------|
| **Python engine** | `pip install mcp-bastion-python` ([PyPI](https://pypi.org/project/mcp-bastion-python/)) |
| **Suite CLI** | `pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"` |
| **Java / Kotlin** | Maven GitHub Packages `io.github.vaquarkhan:mcp-bastion-suite:0.1.0` |
| **Node / TypeScript** | npm GitHub Packages `@vaquarkhan/mcp-bastion-suite@0.1.0` |
| **Go** | `go get github.com/vaquarkhan/mcp-bastion-suite/adapters/go@v0.1.0` |
| **.NET** | NuGet GitHub Packages `McpBastionSuite` 0.1.0 |
| **Any / CI** | `ghcr.io/vaquarkhan/mcp-bastion-suite:0.1.0` or [GitHub Action](action.yml) |

Full matrix: **[docs/DOWNLOADS.md](docs/DOWNLOADS.md)** · Maintainers: **[docs/PUBLISHING.md](docs/PUBLISHING.md)**

### Docker / CI

```bash
docker build -t mcp-bastion-suite:local .
docker run --rm -v "$PWD":/work -w /work mcp-bastion-suite:local \
  validate --config bastion.yaml

# After Docker publish / v* tag:
# docker pull ghcr.io/vaquarkhan/mcp-bastion-suite:0.1.0
```

```yaml
- uses: vaquarkhan/mcp-bastion-suite@main
  with:
    command: validate
    config: bastion.yaml
```

---

## Quick start (real sample data)

Sample CRM/support desk lives in [`examples/_shared/data/`](examples/_shared/data/) (`support_desk.json`, `tools.json`).

```yaml
# bastion.yaml — shared across every language
prompt_guard:
  enabled: true
  threshold: 0.85
  heuristic_fallback: true
pii:
  enabled: true
rate_limit:
  enabled: true
  max_iterations: 15
  timeout_seconds: 60
mode: enforce
```

```bash
cp bastion.yaml.example bastion.yaml
mcp-bastion-suite validate --config bastion.yaml
mkdir -p .bastion/scan
mcp-bastion-suite scan examples/_shared/data/tools.json --format json -o .bastion/scan/catalog.json
```

![Multi-language](./docs/images/multi-language-suite.jpg)

![Features for any language](./docs/images/features-any-language.jpg)

## Language support

| Language | Package | Tutorials | Example (real data) |
|----------|---------|-----------|---------------------|
| **Any (YAML)** | `mcp-bastion-suite` CLI | [yaml](docs/tutorials/yaml.md) | [declarative/](examples/declarative/) |
| **Python** | `mcp-bastion-python` | [python](docs/tutorials/python.md) · [FastMCP](docs/tutorials/fastmcp.md) · [FastAPI](docs/tutorials/fastapi.md) | [frameworks/python](examples/frameworks/python/) |
| **TypeScript** | `@vaquarkhan/mcp-bastion-suite` | [typescript](docs/tutorials/typescript.md) · [Nest](docs/tutorials/nestjs.md) · [Express](docs/tutorials/express.md) · [Fastify](docs/tutorials/fastify.md) | [frameworks/typescript](examples/frameworks/typescript/) |
| **Java** | `mcp-bastion-suite` (Maven) | [java](docs/tutorials/java.md) · [Spring Boot](docs/tutorials/spring-boot.md) · [Spring AI](docs/tutorials/spring-ai.md) · [Quarkus](docs/tutorials/quarkus.md) · [Micronaut](docs/tutorials/micronaut.md) | [frameworks/java](examples/frameworks/java/) · [spring-boot](examples/frameworks/spring-boot/) |
| **Kotlin** | same Maven artifact | [kotlin](docs/tutorials/kotlin.md) · [Kotlin Spring](docs/tutorials/kotlin-spring.md) · [Ktor](docs/tutorials/ktor.md) | [frameworks/kotlin](examples/frameworks/kotlin/) |
| **Go** | `adapters/go` | [go](docs/tutorials/go.md) | [frameworks/go](examples/frameworks/go/) |
| **.NET** | `McpBastionSuite` | [dotnet](docs/tutorials/dotnet.md) | [frameworks/dotnet](examples/frameworks/dotnet/) |
| **Rust** | YAML + CLI | [rust](docs/tutorials/rust.md) | [frameworks/rust](examples/frameworks/rust/) |
| **Third-party MCP** | Proxy | [proxy](docs/tutorials/proxy.md) | — |

Full index: [docs/tutorials/README.md](docs/tutorials/README.md)

![Feature overview](./docs/images/feature-overview-suite.jpg)

## IDE & AI assistants

Works with **Cursor**, **VS Code**, **GitHub Copilot**, **JetBrains**, **Zed**, and terminal agents.

[docs/IDE_INTEGRATION.md](docs/IDE_INTEGRATION.md) · [`.cursorrules`](.cursorrules) · [AGENTS.md](AGENTS.md)

## Docs

| Doc | Purpose |
|-----|---------|
| [docs/DOWNLOADS.md](docs/DOWNLOADS.md) | Install commands for every language / registry |
| [docs/PUBLISHING.md](docs/PUBLISHING.md) | Publish adapters to GitHub Packages + Releases |
| [docs/QUICK_START.md](docs/QUICK_START.md) | First green run |
| [docs/tutorials/](docs/tutorials/) | Per-language walkthroughs with sample data |
| [docs/MULTI_LANGUAGE.md](docs/MULTI_LANGUAGE.md) | Architecture and adoption paths |
| [docs/PYPI_ENGINE.md](docs/PYPI_ENGINE.md) | How Bastion updates flow from PyPI |
| [docs/IDE_INTEGRATION.md](docs/IDE_INTEGRATION.md) | Cursor / VS Code / Copilot tips |
| [CONTRIBUTING.md](CONTRIBUTING.md) · [SECURITY.md](SECURITY.md) · [SUPPORT.md](SUPPORT.md) | Community / security |
| [examples/](examples/) | Runnable packs + `support_desk.json` |

## Upgrade the engine

```bash
pip install -U "mcp-bastion-python>=4.0.0,<5"
mcp-bastion-suite --version
```

Author: [Vaquar Khan](https://github.com/vaquarkhan)
