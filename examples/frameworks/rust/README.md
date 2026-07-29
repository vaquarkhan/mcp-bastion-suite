# Rust example

YAML + CLI only — Bastion stays on PyPI.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e ../../..
mcp-bastion-suite validate --config bastion.yaml

# Optional: call from a build script / CI
# mcp-bastion-suite doctor
```

Runtime proxy in front of a Rust MCP server:

```bash
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

See [validate.sh](./validate.sh). Tutorial: [docs/tutorials/rust.md](../../../docs/tutorials/rust.md)
