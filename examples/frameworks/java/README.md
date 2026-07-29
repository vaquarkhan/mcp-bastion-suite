# Java example — support desk data

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
```

Sample customer: `cust_1001` (Amina Hassan). Dangerous tool: `run_sql`. See [Demo.java](./Demo.java).

```bash
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Tutorial: [docs/tutorials/java.md](../../../docs/tutorials/java.md)
