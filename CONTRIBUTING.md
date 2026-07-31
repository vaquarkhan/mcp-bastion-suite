# Contributing

Thanks for helping with **mcp-bastion-suite** — multi-language connectors for [MCP-Bastion](https://github.com/vaquarkhan/MCP-Bastion).

## Rules

1. **Never vendor** Bastion engine source. Depend on PyPI [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/).
2. Keep adapters **thin** — call CLI / sidecar / proxy; do not reimplement pillars in Java/Go/.NET.
3. Share one `bastion.yaml` + sample data under `examples/_shared/data/`.
4. Do not mix this product with **mcp-test-suite** / **mcp-test-harness** (testing vs security).

## Dev setup

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
pip install -e ".[dev]"
pytest -q
mcp-bastion-suite --version
mcp-bastion-suite validate --config bastion.yaml.example
```

## Adapters

| Path | Build |
|------|-------|
| `adapters/typescript` | `npm install && npm run build` |
| `adapters/java` | `mvn -DskipTests package` |
| `adapters/go` | `go test ./...` |
| `adapters/dotnet` | `dotnet build` |

## Docs / images

- Tutorials: `docs/tutorials/`
- Regen JPGs from SVGs: `python scripts/rasterize_images.py`

## Publish

Maintainers: [docs/PUBLISHING.md](docs/PUBLISHING.md) · workflow **Publish language adapters**.

## PR checklist

- [ ] Tests / validate still green
- [ ] No Bastion source copied into this tree
- [ ] New language packs include `bastion.yaml` + `data/` sample
- [ ] README / DOWNLOADS updated if install coords change
