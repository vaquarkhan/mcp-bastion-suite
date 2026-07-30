# PyPI engine — update flow and pinning

**Rule:** The Bastion security brain lives only in [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/) on PyPI. This suite repo is **connectors** (CLI passthrough + language adapters that shell out to that CLI). **Do not copy** `src/mcp_bastion` from [MCP-Bastion](https://github.com/vaquarkhan/MCP-Bastion) into this tree.

## What this suite is (and is not)

| Layer | Responsibility |
|-------|----------------|
| **MCP-Bastion / PyPI** | Scan → Test → Enforce, prompt guard, PII, IAM, rate limits, dashboard |
| **mcp-bastion-suite** | Shared `bastion.yaml`, tutorials/examples, Docker/Action, thin adapters that call `mcp-bastion-suite` / sidecar |

Adapters are not a second security engine. For significant security capability claims, cite the **engine** repo.

## Pinning (security / supply chain)

| Surface | Default |
|---------|---------|
| **Reproducible** | [`requirements/engine.txt`](../requirements/engine.txt) pins `mcp-bastion-python==…` for Docker + GitHub Action |
| **Library range** | `pyproject.toml`: `mcp-bastion-python>=3.3.1,<4` for flexible app installs |
| **Override** | Docker `--build-arg BASTION_ENGINE_SPEC=…` or Action `engine-spec` input |

Bump the pin intentionally when adopting a new Bastion release; do not rely on silent floating minors in production images.

## Flow

```
GitHub: vaquarkhan/MCP-Bastion
        │  release / Trusted Publishing
        ▼
PyPI:   mcp-bastion-python
        │  pin (engine.txt) or range (pyproject)
        ▼
This repo: mcp-bastion-suite (+ language adapters → CLI)
        ▼
Customer apps
```

## CLI resolution (adapters)

Adapters look up the suite command in this order:

1. Constructor / `command` option  
2. `MCP_BASTION_SUITE_CMD` (full path recommended on Windows)  
3. `.venv` / `venv` Scripts or bin  
4. `PATH` (`mcp-bastion-suite`)  
5. `python -m mcp_bastion_suite`

## Verify

```bash
mcp-bastion-suite --version
mcp-bastion-suite doctor --suite-only   # warns if pip-audit missing
```

## What never belongs here

- Vendored `mcp_bastion/`
- Reimplementing prompt guard / PII / IAM in Java/Go/.NET/TS
