# Agent notes (mcp-bastion-suite)

## Product split

| Repo | Role |
|------|------|
| https://github.com/vaquarkhan/MCP-Bastion | Security engine → PyPI `mcp-bastion-python` |
| https://github.com/vaquarkhan/mcp-bastion-suite | Multi-language connectors (this repo) |

## Do

- Depend on PyPI: `mcp-bastion-python>=3.3.1,<4`
- Share `bastion.yaml` + `examples/_shared/data/support_desk.json`
- Forward CLI work through `mcp-bastion-suite` → engine
- Keep adapters thin (no reimplemented pillars)

## Don't

- Vendor Bastion Python source into this tree
- Treat Bastion as an OpenAI “swap base URL” gateway — it sits on the **MCP tool path**
- Mix in mcp-test-harness / mcp-test-suite — different product

## Verify

```bash
mcp-bastion-suite --version
mcp-bastion-suite doctor
mcp-bastion-suite validate --config bastion.yaml.example
```
