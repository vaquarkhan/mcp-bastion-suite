# Security Policy

## Supported versions

Use the latest **mcp-bastion-suite** release together with a supported [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/) range (`>=3.3.1,<4` unless otherwise noted).

Security **enforcement** lives in the engine (MCP-Bastion / PyPI). This repo only ships connectors.

## Reporting a vulnerability

Please report security issues privately via GitHub **Security → Report a vulnerability** on:

- Connectors: https://github.com/vaquarkhan/mcp-bastion-suite
- Engine: https://github.com/vaquarkhan/MCP-Bastion

Do not open a public issue for exploitable findings.

## Scope notes

- Prompt injection, PII leakage, IAM bypass → primarily **MCP-Bastion** engine
- Adapter install / packaging / docs → **mcp-bastion-suite**
