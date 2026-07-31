# IDE & AI assistant integration

Use **mcp-bastion-suite** from Cursor, VS Code, Copilot, JetBrains, or terminal agents. The engine is always PyPI [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/).

## Rules of the road

1. Never vendor `src/mcp_bastion` from [MCP-Bastion](https://github.com/vaquarkhan/MCP-Bastion) into this repo.
2. Depend on `mcp-bastion-python>=4.0.0,<5` and upgrade with pip / Dependabot.
3. Share one `bastion.yaml` across languages; use `examples/_shared/data/` for realistic tool demos.

## Cursor / VS Code

- Repo rules: [`.cursorrules`](../.cursorrules) · [AGENTS.md](../AGENTS.md)
- Ask the agent to: validate policy, scan `data/tools.json`, or wire a language adapter to the PyPI sidecar.

```bash
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan examples/_shared/data/tools.json
```

## MCP client configs

Point Cursor / Claude Desktop / Copilot at your **Bastion-wrapped** server command (or the Bastion proxy URL), not the unprotected upstream. See [MCP-Bastion LLM_INTEGRATION](https://github.com/vaquarkhan/MCP-Bastion/blob/main/docs/LLM_INTEGRATION.md).

## Suggested agent prompts

- “Validate `examples/frameworks/python/bastion.yaml` and explain which pillars are on.”
- “Add a CI step that scans `tools.json` and fails on high findings.”
- “Wire NestJS to `MCP_BASTION_SIDECAR` using the TypeScript adapter.”
