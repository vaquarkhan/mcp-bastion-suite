# Tutorial: Rust

There is no native Rust security rewrite — use the **YAML + CLI** path so Bastion stays on PyPI.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e .
cp examples/frameworks/rust/bastion.yaml .
mcp-bastion-suite validate --config bastion.yaml
```

In CI (`cargo test` / GitHub Actions):

```bash
mcp-bastion-suite doctor
mcp-bastion-suite validate --config bastion.yaml
```

Runtime: run your Rust MCP on loopback and put Bastion in front:

```bash
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Example: [examples/frameworks/rust](../../examples/frameworks/rust/).
