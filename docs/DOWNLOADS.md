# Downloads / install

Engine (required for all paths): **[mcp-bastion-python on PyPI](https://pypi.org/project/mcp-bastion-python/)**

## Python suite CLI (all languages)

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e .   # or: pip install mcp-bastion-suite (when published)
mcp-bastion-suite --version
mcp-bastion-suite doctor
```

## YAML / any

```bash
cp bastion.yaml.example bastion.yaml
mcp-bastion-suite validate --config bastion.yaml
```

Tutorial: [tutorials/yaml.md](tutorials/yaml.md) · Example: [examples/declarative](../examples/declarative/)

## Python / FastMCP / FastAPI

```bash
pip install "mcp-bastion-python>=3.3.1,<4" mcp
mcp-bastion-suite validate --config examples/frameworks/python/bastion.yaml
```

Tutorials: [python](tutorials/python.md) · [fastmcp](tutorials/fastmcp.md) · [fastapi](tutorials/fastapi.md)

## TypeScript / NestJS / Express

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
cd adapters/typescript && npm install
export MCP_BASTION_SIDECAR=http://127.0.0.1:8000
# Optional full wrap: npm install @mcp-bastion/core @modelcontextprotocol/sdk
```

Tutorials: [typescript](tutorials/typescript.md) · [nestjs](tutorials/nestjs.md) · [express](tutorials/express.md)

## Java / Kotlin / Spring / Quarkus

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
cd adapters/java && mvn -q -DskipTests package
```

Tutorials: [java](tutorials/java.md) · [spring-boot](tutorials/spring-boot.md) · [spring-ai](tutorials/spring-ai.md) · [quarkus](tutorials/quarkus.md) · [kotlin](tutorials/kotlin.md)

## Go

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
cd adapters/go && go test ./...
```

Tutorial: [tutorials/go.md](tutorials/go.md)

## .NET

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
cd adapters/dotnet && dotnet build
```

Tutorial: [tutorials/dotnet.md](tutorials/dotnet.md)

## Rust

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
mcp-bastion-suite validate --config examples/frameworks/rust/bastion.yaml
```

Tutorial: [tutorials/rust.md](tutorials/rust.md)

## Upgrade the engine only

```bash
pip install -U "mcp-bastion-python>=3.3.1,<4"
mcp-bastion-suite --version
```

No need to reinstall language adapters for compatible Bastion patch/minor releases within the declared range.  
See [PYPI_ENGINE.md](PYPI_ENGINE.md).
