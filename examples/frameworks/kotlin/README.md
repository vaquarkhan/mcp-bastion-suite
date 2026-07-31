# Kotlin example — support desk data

Runnable Maven + Kotlin app (same Java adapter artifact).

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"

cd adapters/java && mvn -DskipTests install
cd ../../examples/frameworks/kotlin
mvn -q exec:java
```

Tutorial: [kotlin.md](../../../docs/tutorials/kotlin.md)
