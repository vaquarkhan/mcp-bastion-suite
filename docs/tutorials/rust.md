# Tutorial: Rust

YAML + CLI only — Bastion stays on PyPI. Data: [examples/frameworks/rust/data](../../examples/frameworks/rust/data/).

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
cd examples/frameworks/rust
bash validate.sh
# or:
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
```

```bash
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```
