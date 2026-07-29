# Spring Boot example — support desk data

> **Stub pack:** policy + CRM sample data only (no Spring Boot app sources). Use this with [spring-boot.md](../../../docs/tutorials/spring-boot.md) or wire your own app against the Maven adapter (`adapters/java`).

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
mcp-bastion-suite validate --config bastion.yaml
mkdir -p .bastion/scan
mcp-bastion-suite scan data/tools.json --format json -o .bastion/scan/tools.json
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Smoke IDs: `cust_1001`, `tkt_9001`, `ord_55002`.
