# Java example — support desk data

Runnable Maven app that calls the suite adapter (`validate` + `scan`) and prints `cust_1001`.

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"

# from repo root
cd adapters/java && mvn -DskipTests install
cd ../../examples/frameworks/java
mvn -q exec:java
```

Tool `run_sql` is a **runtime** IAM/content-filter demo; static scan usually only flags its unbounded `query` string.

Tutorial: [docs/tutorials/java.md](../../../docs/tutorials/java.md)
