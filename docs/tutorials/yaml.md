# Tutorial: YAML / any language (`bastion.yaml`)

**Sample data:** [examples/_shared/data](../../examples/_shared/data/) · **Declarative pack:** [examples/declarative](../../examples/declarative/)

## 1. Install

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
mcp-bastion-suite --version
```

## 2. Policy + real tool catalog

```bash
cp bastion.yaml.example bastion.yaml
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan examples/_shared/data/tools.json --format json -o .bastion/scan/catalog.json
mcp-bastion-suite doctor
```

`tools.json` defines `get_customer`, `list_tickets`, `create_ticket`, `get_order`, `run_sql` — matching the support-desk examples in every language pack.

## 3. Serve / proxy

```bash
mcp-bastion-suite serve --config bastion.yaml --http 8080
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

## 4. Point every language at the same files

| Stack | Config | Data |
|-------|--------|------|
| TypeScript | `bastion.yaml` | `examples/frameworks/typescript/data/` |
| Java / Kotlin | same | `examples/frameworks/java/data/` |
| Go / .NET / Rust | same | respective `data/` folders |

Next: [tutorials index](README.md).
