# Quick start

## 1. Install engine from PyPI + suite

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
pip install -e .
mcp-bastion-suite --version
```

You should see both suite and **engine** versions.

## 2. Policy file

```bash
cp bastion.yaml.example bastion.yaml
mcp-bastion-suite validate --config bastion.yaml
```

## 3. Doctor

```bash
mcp-bastion-suite doctor
```

## 4. Pick a language

| Stack | Next |
|-------|------|
| YAML only | [tutorials/yaml.md](tutorials/yaml.md) |
| Python | [tutorials/python.md](tutorials/python.md) |
| TypeScript | [tutorials/typescript.md](tutorials/typescript.md) |
| Java / Spring | [tutorials/java.md](tutorials/java.md) |
| Go | [tutorials/go.md](tutorials/go.md) |
| .NET | [tutorials/dotnet.md](tutorials/dotnet.md) |
| Rust | [tutorials/rust.md](tutorials/rust.md) |
| Third-party MCP | [tutorials/proxy.md](tutorials/proxy.md) |

Examples index: [examples/README.md](../examples/README.md) · Full tutorial list: [tutorials/README.md](tutorials/README.md)
