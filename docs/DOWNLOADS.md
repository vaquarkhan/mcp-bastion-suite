# Downloads (v0.1.0)

Same publish matrix as [mcp-test-suite](https://github.com/vaquarkhan/mcp-test-suite) — connectors here; **engine on PyPI**.

| Registry | Package | Status |
|----------|---------|--------|
| **PyPI (engine)** | [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/) | **Available** |
| **git (suite CLI)** | `mcp-bastion-suite` | **Available** |
| **Maven (GitHub Packages)** | `io.github.vaquarkhan:mcp-bastion-suite:0.1.0` | **Available** |
| **npm (GitHub Packages)** | `@vaquarkhan/mcp-bastion-suite@0.1.0` | **Available** |
| **NuGet (GitHub Packages)** | `McpBastionSuite` 0.1.0 | **Available** |
| **Go modules** | `…/adapters/go@v0.1.0` | **Available** (`adapters/go/v0.1.0`) |
| **Release assets** | [v0.1.0](https://github.com/vaquarkhan/mcp-bastion-suite/releases/tag/v0.1.0) | **Available** |
| **GHCR** | `ghcr.io/vaquarkhan/mcp-bastion-suite:0.1.0` | **Available** |
| **GitHub Action** | `vaquarkhan/mcp-bastion-suite@v0.1.0` / `@main` | **Available** |

GitHub Packages installs need a PAT with `read:packages`. Release assets do not. If a package is still private, set visibility in the GitHub Packages UI.

---

## 0. Engine (required for every language)

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
mcp-bastion-suite --version
mcp-bastion-suite doctor --suite-only
```

---

## 1. Java / Kotlin — Maven (GitHub Packages)

```xml
<repositories>
  <repository>
    <id>github</id>
    <url>https://maven.pkg.github.com/vaquarkhan/mcp-bastion-suite</url>
  </repository>
</repositories>
<dependency>
  <groupId>io.github.vaquarkhan</groupId>
  <artifactId>mcp-bastion-suite</artifactId>
  <version>0.1.0</version>
</dependency>
```

Or download the JAR from the [v0.1.0 release](https://github.com/vaquarkhan/mcp-bastion-suite/releases/tag/v0.1.0).

---

## 2. Node / TypeScript — npm (GitHub Packages)

```ini
# .npmrc
@vaquarkhan:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_PAT
```

```bash
npm install @vaquarkhan/mcp-bastion-suite@0.1.0
```

**Dev (this repo):** `cd examples/frameworks/typescript && npm install` (links `file:../../../adapters/typescript`).

Optional MCP server wrap (engine TypeScript package, **separate** from this suite). Public npm may 404 until MCP-Bastion publishes it — build from source if needed:

```bash
# Prefer when published:
npm install @mcp-bastion/core
# Fallback:
# git clone https://github.com/vaquarkhan/MCP-Bastion.git
# npm install /path/to/MCP-Bastion/packages/core
# Docs: https://github.com/vaquarkhan/MCP-Bastion/tree/main/packages/core
```

---

## 3. Go — module (git tag)

```bash
go get github.com/vaquarkhan/mcp-bastion-suite/adapters/go@v0.1.0
```

---

## 4. .NET — NuGet (GitHub Packages)

```bash
dotnet nuget add source "https://nuget.pkg.github.com/vaquarkhan/index.json" \
  --name github --username USER --password PAT --store-password-in-clear-text
dotnet add package McpBastionSuite --version 0.1.0
```

Or use the `.nupkg` from the [v0.1.0 release](https://github.com/vaquarkhan/mcp-bastion-suite/releases/tag/v0.1.0).

---

## 5. Docker / GHCR / GitHub Action

```bash
docker pull ghcr.io/vaquarkhan/mcp-bastion-suite:0.1.0
# or build locally:
docker build -t mcp-bastion-suite:local .
docker run --rm mcp-bastion-suite:local --version
```

```yaml
- uses: vaquarkhan/mcp-bastion-suite@v0.1.0
  with:
    command: validate
    config: bastion.yaml
```

---

## Publish (maintainers)

```text
Actions → Publish language adapters → version X.Y.Z → dry_run false
Actions → Docker publish → tag X.Y.Z
git tag adapters/go/vX.Y.Z && git push origin adapters/go/vX.Y.Z
```

See [PUBLISHING.md](PUBLISHING.md).
