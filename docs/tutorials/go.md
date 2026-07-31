# Tutorial: Go

**Example:** [examples/frameworks/go](../../examples/frameworks/go/) · Data: `data/support_desk.json`

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
cd examples/frameworks/go
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
go run .
```

```go
s := bastionsuite.New("bastion.yaml")
_ = s.Validate(context.Background())
```

Protect a Go MCP server:

```bash
mcp-bastion-suite serve --config bastion.yaml \
  --proxy http://127.0.0.1:9000/mcp --http 8080
```

Try tools `get_order` / `ord_55001` through the proxy. Engine upgrades: `pip install -U "mcp-bastion-python>=4.0.0,<5"`.
