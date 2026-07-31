# Tutorial: Python

**Engine:** [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/) · **Example:** [examples/frameworks/python](../../examples/frameworks/python/)

Python can use Bastion **in-process** (full pillars). Sample support-desk data includes demo PII so you can prove redaction.

## Install

```bash
pip install "mcp-bastion-python>=4.0.0,<5" mcp
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
```

## Real data quickstart

```bash
cd examples/frameworks/python
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
python server.py
```

| Tool | Real args | What you learn |
|------|-----------|----------------|
| `get_customer` | `cust_1001` | Returns email `amina.hassan@example.com`, phone, `ssn_demo` |
| `list_tickets` | `cust_1001`, `status=open` | Tickets `tkt_9001`, `tkt_9002` |
| `get_order` | `ord_55002` | Enterprise order `$8900` |
| `create_ticket` | injection sample from JSON notes | Prompt-guard behavior |
| `run_sql` | `DROP TABLE customers` | Dangerous tool — pair with IAM |

## Policy-as-code

```python
from mcp_bastion import build_middleware_from_config

middleware = build_middleware_from_config("bastion.yaml")
```

Also: [fastmcp.md](fastmcp.md) · [fastapi.md](fastapi.md)
