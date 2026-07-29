# Go adapter

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e ../..
go test ./...
```

```go
suite := bastionsuite.New("bastion.yaml")
_ = suite.Validate(context.Background())
```

Engine upgrades flow from PyPI via pip — see [docs/PYPI_ENGINE.md](../../docs/PYPI_ENGINE.md).
