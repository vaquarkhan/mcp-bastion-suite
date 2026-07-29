# Tutorial: FastMCP

**Example:** [examples/frameworks/python](../../examples/frameworks/python/)

```bash
pip install "mcp-bastion-python>=3.3.1,<4" mcp
cd examples/frameworks/python
mcp-bastion-suite validate --config bastion.yaml
python server.py
```

`server.py` loads real customers (`cust_1001`…) and tools from `data/`. Middleware: `build_middleware_from_config("bastion.yaml")`.

Try `get_customer("cust_1001")` then a jailbreak subject from `notes.injection_samples`. Full overview: [python.md](python.md).
