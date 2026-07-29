# Java example

Validate shared policy via the Java adapter (CLI → PyPI engine). Runtime: Bastion proxy.

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e ../../..
mcp-bastion-suite validate --config bastion.yaml

cd ../../../adapters/java && mvn -q -DskipTests package
javac -cp ... Demo.java   # or run from your Maven module depending on the adapter JAR
```

```bash
# Proxy pattern
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

See [Demo.java](./Demo.java). Tutorial: [docs/tutorials/java.md](../../../docs/tutorials/java.md)
