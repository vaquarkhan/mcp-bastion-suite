# Tutorial: Quarkus

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
cd examples/frameworks/java
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Use Java adapter in Quarkus tests (`BastionSuite.validate()`). Sample customer `cust_1003`. See [java.md](java.md).
