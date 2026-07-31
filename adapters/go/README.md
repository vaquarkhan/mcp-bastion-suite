# Go adapter

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
pip install -e ../..
# Optional: export MCP_BASTION_SUITE_CMD=$PWD/.venv/bin/mcp-bastion-suite
go test ./...
```

```go
suite := bastionsuite.New("bastion.yaml")
_ = suite.Validate(context.Background())
res, err := suite.Scan(context.Background(), "data/tools.json", "--format", "json")
// res.ExitCode == 1 often means high-severity findings; err is only spawn/resolve failure
```

See [docs/PYPI_ENGINE.md](../../docs/PYPI_ENGINE.md) for CLI resolution and engine pinning.
