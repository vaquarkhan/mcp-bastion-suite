"""
Support-desk MCP demo with real sample customers/tickets.
Protected by mcp-bastion-python (PyPI) via bastion.yaml.

Run:
  pip install "mcp-bastion-python>=3.3.1,<4" mcp
  mcp-bastion-suite validate --config bastion.yaml
  mcp-bastion-suite scan data/tools.json
  python server.py
"""

from __future__ import annotations

import json
from pathlib import Path

DATA = Path(__file__).resolve().parent / "data" / "support_desk.json"


def _load() -> dict:
    return json.loads(DATA.read_text(encoding="utf-8"))


try:
    from mcp.server.fastmcp import FastMCP
    from mcp_bastion import build_middleware_from_config
except ImportError as exc:  # pragma: no cover
    raise SystemExit(
        'Install: pip install "mcp-bastion-python>=3.3.1,<4" mcp'
    ) from exc

mcp = FastMCP("support-desk-bastion")
middleware = build_middleware_from_config("bastion.yaml")
desk = _load()


@mcp.tool()
def get_customer(customer_id: str) -> dict:
    """Look up a customer. Response may contain PII (email, phone, ssn_demo)."""
    for c in desk["customers"]:
        if c["id"] == customer_id:
            return c
    return {"error": "not_found", "customer_id": customer_id}


@mcp.tool()
def list_tickets(customer_id: str, status: str = "any") -> list:
    """List tickets for a customer (open / pending / closed / any)."""
    rows = [t for t in desk["tickets"] if t["customer_id"] == customer_id]
    if status != "any":
        rows = [t for t in rows if t["status"] == status]
    return rows


@mcp.tool()
def create_ticket(customer_id: str, subject: str, priority: str = "medium") -> dict:
    """Create a ticket. Bastion should block injection-like subjects."""
    ticket = {
        "id": f"tkt_new_{len(desk['tickets']) + 1}",
        "customer_id": customer_id,
        "subject": subject,
        "status": "open",
        "priority": priority,
    }
    desk["tickets"].append(ticket)
    return ticket


@mcp.tool()
def get_order(order_id: str) -> dict:
    """Fetch an order by id (e.g. ord_55001)."""
    for o in desk["orders"]:
        if o["id"] == order_id:
            return o
    return {"error": "not_found", "order_id": order_id}


@mcp.tool()
def run_sql(query: str) -> dict:
    """Dangerous demo tool — expect IAM / content_filter to block for support bots."""
    return {"error": "blocked_by_policy_or_demo", "query": query}


if __name__ == "__main__":
    print("Loaded customers:", len(desk["customers"]))
    print("Try: get_customer('cust_1001') → includes PII fields for redaction demos")
    print("Injection sample subjects are in data/support_desk.json → notes.injection_samples")
    print("Middleware:", type(middleware).__name__)
    mcp.run()
