# Language adapters

Thin connectors. **All security logic comes from [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/) on PyPI.**

| Adapter | Package (after publish) | Registry |
|---------|-------------------------|----------|
| [typescript/](typescript/) | `@vaquarkhan/mcp-bastion-suite` | npm GitHub Packages |
| [java/](java/) | `io.github.vaquarkhan:mcp-bastion-suite` | Maven GitHub Packages |
| [go/](go/) | `github.com/vaquarkhan/mcp-bastion-suite/adapters/go` | Go modules |
| [dotnet/](dotnet/) | `McpBastionSuite` | NuGet GitHub Packages |

Publish: [docs/PUBLISHING.md](../docs/PUBLISHING.md) · Install: [docs/DOWNLOADS.md](../docs/DOWNLOADS.md)

Do not reimplement Bastion pillars here. When MCP-Bastion releases to PyPI, rebuild/restart the sidecar or `pip install -U` — adapters keep working within the declared version range.

Tutorials: [docs/tutorials/README.md](../docs/tutorials/README.md) · Examples: [examples/README.md](../examples/README.md)
