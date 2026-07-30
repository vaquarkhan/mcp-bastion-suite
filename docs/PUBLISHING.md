# Publishing adapters

Parity with [mcp-test-suite publishing](https://github.com/vaquarkhan/mcp-test-suite/blob/init/docs/PUBLISHING.md).

## What publishes where

| Artifact | Registry | Package |
|----------|----------|---------|
| Security **engine** | **PyPI only** | [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/) from [MCP-Bastion](https://github.com/vaquarkhan/MCP-Bastion) |
| Suite CLI (connectors) | git / optional PyPI later | `pip install git+https://github.com/vaquarkhan/mcp-bastion-suite.git` |
| Java / Kotlin | GitHub Packages (Maven) | `io.github.vaquarkhan:mcp-bastion-suite` |
| TypeScript / Node | GitHub Packages (npm) | `@vaquarkhan/mcp-bastion-suite` |
| .NET | GitHub Packages (NuGet) | `McpBastionSuite` |
| Go | Go modules via git tag | `adapters/go/vX.Y.Z` |
| Binaries | GitHub Release | JAR / `.tgz` / `.nupkg` |
| Docker | GHCR | `ghcr.io/vaquarkhan/mcp-bastion-suite` |

**Never vendor** Bastion engine source into this repo. Engine upgrades = `pip install -U mcp-bastion-python`.

## Default workflow

```text
Actions → Publish language adapters → version 0.1.0 → dry_run: true  (smoke)
Actions → Publish language adapters → version 0.1.0 → dry_run: false
```

That publishes to **GitHub Packages** and creates/updates **Release `v0.1.0`** with assets.

### Docker / GHCR

```text
Actions → Docker publish → tag 0.1.0
# or push git tag v0.1.0 (triggers docker-publish.yml)
```

Image: `ghcr.io/vaquarkhan/mcp-bastion-suite:0.1.0`

### Go tag (manual after release)

```bash
git tag adapters/go/v0.1.0
git push origin adapters/go/v0.1.0
```

### Dry run (build only)

```text
dry_run: true
```

### After publish

1. Make GitHub Packages public: set repo secret **`PACKAGES_TOKEN`** (classic PAT with `write:packages`) or flip visibility in the Packages UI (`GITHUB_TOKEN` usually cannot).
2. Optional: publish suite CLI to PyPI (not automated).

Install instructions: [DOWNLOADS.md](DOWNLOADS.md).
