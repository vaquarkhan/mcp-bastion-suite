# Downloads

Same publish matrix as [mcp-test-suite](https://github.com/vaquarkhan/mcp-test-suite) — connectors here; **engine on PyPI**.

> **Status:** Suite CLI works today via **git install**. Language adapters (Maven / npm / NuGet / Go / Release assets / GHCR) become available **after** you run **Actions → Publish language adapters** (and tag Go). Until then, build adapters from this repo (`adapters/*`).

| Registry | Package | Available now? |
|----------|---------|----------------|
| **PyPI (engine)** | [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/) | **Yes** |
| **git (suite CLI)** | `mcp-bastion-suite` | **Yes** |
| **Maven (GitHub Packages)** | `io.github.vaquarkhan:mcp-bastion-suite` | After publish workflow |
| **npm (GitHub Packages)** | `@vaquarkhan/mcp-bastion-suite` | After publish workflow |
| **NuGet (GitHub Packages)** | `McpBastionSuite` | After publish workflow |
| **Go modules** | `…/adapters/go@vX.Y.Z` | After `adapters/go/v*` tag |
| **Release assets** | JAR / `.tgz` / `.nupkg` | After publish workflow |
| **GHCR** | `ghcr.io/vaquarkhan/mcp-bastion-suite` | After Docker publish / `v*` tag |
| **GitHub Action** | `vaquarkhan/mcp-bastion-suite@main` | **Yes** (composite) |

GitHub Packages installs need a PAT with `read:packages`. Release assets do not.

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

**After publish**, or build locally: `cd adapters/java && mvn -DskipTests package`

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

---

## 2. Node / TypeScript — npm (GitHub Packages)

**Dev (this repo):**

```bash
cd examples/frameworks/typescript
npm install   # file: link to adapters/typescript
```

**After publish:**

```ini
# .npmrc
@vaquarkhan:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_PAT
```

```bash
npm install @vaquarkhan/mcp-bastion-suite
```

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

**Dev:** use a `replace` directive → `../../../adapters/go`  
**After tag:**

```bash
go get github.com/vaquarkhan/mcp-bastion-suite/adapters/go@v0.1.0
```

```bash
git tag adapters/go/v0.1.0 && git push origin adapters/go/v0.1.0
```

---

## 4. .NET — NuGet (GitHub Packages)

**Dev:** `dotnet add reference ../../../adapters/dotnet/McpBastionSuite/McpBastionSuite.csproj`  
**After publish:**

```bash
dotnet nuget add source "https://nuget.pkg.github.com/vaquarkhan/index.json" \
  --name github --username USER --password PAT --store-password-in-clear-text
dotnet add package McpBastionSuite --version 0.1.0
```

---

## 5. Docker / GHCR / GitHub Action

```bash
docker build -t mcp-bastion-suite:local .
docker run --rm mcp-bastion-suite:local --version
```

After **Docker publish** / `v*` tag:

```bash
docker pull ghcr.io/vaquarkhan/mcp-bastion-suite:0.1.0
```

```yaml
- uses: vaquarkhan/mcp-bastion-suite@main
  with:
    command: validate
    config: bastion.yaml
```

---

## Publish (maintainers)

```text
Actions → Publish language adapters → version 0.1.0 → dry_run false
Actions → Docker publish → tag 0.1.0
git tag adapters/go/v0.1.0 && git push origin adapters/go/v0.1.0
```

See [PUBLISHING.md](PUBLISHING.md).
