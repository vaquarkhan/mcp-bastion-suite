# Spring Boot example — support desk data

Minimal Spring Boot app: on startup runs Bastion `validate` + `scan`, then prints sample CRM customer `cust_1001`.

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"

cd adapters/java && mvn -DskipTests install
cd ../../examples/frameworks/spring-boot
mvn -q spring-boot:run
```

Smoke IDs: `cust_1001`, `tkt_9001`, `ord_55002`. Tutorial: [spring-boot.md](../../../docs/tutorials/spring-boot.md)
