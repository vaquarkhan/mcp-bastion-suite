# PyPI engine — automatic update flow

**Rule:** The Bastion security brain lives only in [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/) on PyPI. This suite repo is adapters + packaging. **Do not copy** `src/mcp_bastion` from [MCP-Bastion](https://github.com/vaquarkhan/MCP-Bastion) into this tree.

## Flow

```
GitHub: vaquarkhan/MCP-Bastion
        │  release / Trusted Publishing
        ▼
PyPI:   mcp-bastion-python  (e.g. 3.3.1 → 3.4.0)
        │  pip install / Docker rebuild / Dependabot
        ▼
This repo: mcp-bastion-suite (+ language adapters)
        │
        ▼
Customer apps (Java, Node, Go, .NET, Python)
```

## How upgrades land here

| Surface | Mechanism |
|---------|-----------|
| **Python dependency** | `pyproject.toml`: `mcp-bastion-python>=3.3.1,<4` |
| **Local / CI** | `pip install -U "mcp-bastion-python>=3.3.1,<4"` |
| **Docker** | `Dockerfile` runs `pip install` from PyPI at image build |
| **Dependabot** | `.github/dependabot.yml` opens PRs when the engine bumps |
| **Adapters** | Call sidecar / CLI / proxy that **is** the PyPI package — no reimplemented pillars |

## Verify which engine you have

```bash
mcp-bastion-suite --version
# mcp-bastion-suite 0.1.0 (engine mcp-bastion-python 3.3.1)
```

```bash
python -c "from importlib.metadata import version; print(version('mcp-bastion-python'))"
```

## Major bumps

When Bastion ships a **new major** on PyPI (e.g. `4.x`), update the suite range intentionally:

```toml
"mcp-bastion-python>=4.0.0,<5"
```

Until then, compatible `3.x` releases flow in within `>=3.3.1,<4` on the next install or image rebuild.

## What never belongs in this repo

- Vendored copies of `mcp_bastion/`
- Git submodules of MCP-Bastion as the runtime engine
- Reimplementing prompt guard / PII / IAM in Java/Go/.NET

Native adapters only **wire** identity, config paths, and process/sidecar lifecycle to the PyPI engine.
