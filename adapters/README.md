# Language adapters

Thin connectors. **All security logic comes from [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/) on PyPI.**

| Adapter | Package path | Integration style |
|---------|--------------|-------------------|
| TypeScript | [typescript/](typescript/) | Sidecar URL + shared `bastion.yaml` |
| Java | [java/](java/) | Spawn / invoke PyPI CLI + sidecar |
| Go | [go/](go/) | Spawn / invoke PyPI CLI + sidecar |
| .NET | [dotnet/](dotnet/) | Spawn / invoke PyPI CLI + sidecar |

Do not reimplement Bastion pillars here. When MCP-Bastion releases to PyPI, rebuild/restart the sidecar or `pip install -U` — adapters keep working within the declared version range.

Tutorials: [docs/tutorials/README.md](../docs/tutorials/README.md) · Examples: [examples/README.md](../examples/README.md)
