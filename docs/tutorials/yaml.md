# Tutorial: YAML / any language (`bastion.yaml`)

Use this path when you want **one shared policy** for every stack.  
Enforcement still runs inside **mcp-bastion-python** from PyPI.

## 1. Install

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e .   # mcp-bastion-suite from this repo
mcp-bastion-suite --version
```

## 2. Policy file

```bash
cp bastion.yaml.example bastion.yaml
# or use the declarative example:
cp examples/declarative/bastion.yaml bastion.yaml
```

Minimal policy:

```yaml
prompt_guard:
  enabled: true
  threshold: 0.85
  heuristic_fallback: true

pii:
  enabled: true

rate_limit:
  enabled: true
  max_iterations: 15
  timeout_seconds: 60

mode: enforce
```

## 3. Validate

```bash
mcp-bastion-suite validate --config bastion.yaml
```

## 4. Scan / doctor / redteam

```bash
mcp-bastion-suite doctor
mcp-bastion-suite scan tools.json --format json -o .bastion/scan/catalog.json
# mcp-bastion-suite redteam   # when you have a live server + policy
```

## 5. Serve or proxy (engine CLI)

```bash
# Policy-backed HTTP MCP surface
mcp-bastion-suite serve --config bastion.yaml --http 8080

# Or proxy an upstream MCP URL through Bastion
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

## 6. Point every language at the same file

| Stack | How |
|-------|-----|
| TypeScript | `createBastionSuite({ configPath: "bastion.yaml", sidecarUrl })` |
| Java / Kotlin | `new BastionSuite(Path.of("bastion.yaml"))` |
| Go | `bastionsuite.New("bastion.yaml")` |
| .NET | `new BastionSuite("bastion.yaml")` |
| Rust | shell out to `mcp-bastion-suite validate --config bastion.yaml` |

Example pack: [examples/declarative](../../examples/declarative/).

Next: your language tutorial in [README.md](README.md).
