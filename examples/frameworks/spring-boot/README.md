# Spring Boot example — support desk data

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Smoke IDs: `cust_1001`, `tkt_9001`, `ord_55002`. Tutorial: [spring-boot.md](../../../docs/tutorials/spring-boot.md)
