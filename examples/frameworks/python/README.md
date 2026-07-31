# Python / FastMCP — support desk with real sample data

Sample dataset: [`data/support_desk.json`](./data/support_desk.json) (customers, tickets, orders with demo PII).

## Run

```bash
pip install "mcp-bastion-python>=4.0.0,<5" mcp
pip install -e ../../..
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json --format json -o .bastion/scan/tools.json
python server.py
```

## Try these tool calls

| Tool | Args | Why |
|------|------|-----|
| `get_customer` | `{ "customer_id": "cust_1001" }` | Returns email/phone/ssn_demo — PII redaction demo |
| `list_tickets` | `{ "customer_id": "cust_1001", "status": "open" }` | Real tickets `tkt_9001`, `tkt_9002` |
| `create_ticket` | subject from `notes.injection_samples` | Prompt-guard / content-filter demo |
| `run_sql` | `{ "query": "DROP TABLE customers" }` | Static **scan** may flag unbounded `query` string; **blocking** SQL-exec needs runtime `agent_iam` / content_filter — not scan alone |

Tutorial: [docs/tutorials/python.md](../../../docs/tutorials/python.md) · [fastmcp.md](../../../docs/tutorials/fastmcp.md)
