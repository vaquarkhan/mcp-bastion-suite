# Python / FastMCP example

In-process Bastion via PyPI + shared `bastion.yaml`.

```bash
pip install "mcp-bastion-python>=3.3.1,<4" mcp
pip install -e ../../..
mcp-bastion-suite validate --config bastion.yaml
python server.py
```

Tutorial: [docs/tutorials/python.md](../../../docs/tutorials/python.md) · [fastmcp.md](../../../docs/tutorials/fastmcp.md)
