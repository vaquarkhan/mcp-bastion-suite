# Downloads

Connectors here; **engine on PyPI** ([mcp-bastion-python](https://pypi.org/project/mcp-bastion-python/) **4.x**).

| Registry | Package | Status |
|----------|---------|--------|
| **PyPI (engine)** | `mcp-bastion-python` **4.0.0+** | **Available** |
| **git (suite CLI)** | `mcp-bastion-suite` **0.2.0** (`main`) | **Available** (git) |
| **Maven (GitHub Packages)** | `io.github.vaquarkhan:mcp-bastion-suite` | **0.1.0** published — run Publish workflow for **0.2.0** |
| **npm (GitHub Packages)** | `@vaquarkhan/mcp-bastion-suite` | **0.1.0** published — run Publish workflow for **0.2.0** |
| **NuGet (GitHub Packages)** | `McpBastionSuite` | **0.1.0** published — run Publish workflow for **0.2.0** |
| **Go modules** | `…/adapters/go@v*` | Tag `adapters/go/v0.2.0` after publish |
| **Release / GHCR** | `v0.1.0` / `:0.1.0` | Republish for **0.2.0** + engine pin 4.0.0 |
| **GitHub Action** | `vaquarkhan/mcp-bastion-suite@main` | Picks up `requirements/engine.txt` on next use of `@main` |

Full publish steps: **[PUBLISHING.md](PUBLISHING.md)**.

GitHub Packages installs need a PAT with `read:packages`. Release assets do not.

---

## 0. Engine (required for every language)

```bash
pip install -U "mcp-bastion-python>=4.0.0,<5"
pip install -U "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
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
  <version>0.2.0</version> <!-- after Publish workflow; until then use 0.1.0 or mvn install from adapters/java -->
</dependency>
```

---

## 2. Node / TypeScript — npm (GitHub Packages)

```ini
# .npmrc
@vaquarkhan:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_PAT
```

```bash
npm install @vaquarkhan/mcp-bastion-suite@0.2.0
# until 0.2.0 is published: @0.1.0 or file: path to adapters/typescript
```

Optional MCP wrap from the **engine** repo: `@mcp-bastion/core` (not this suite).

---

## 3. Go — module (git tag)

```bash
go get github.com/vaquarkhan/mcp-bastion-suite/adapters/go@v0.2.0
```

---

## 4. .NET — NuGet (GitHub Packages)

```bash
dotnet nuget add source "https://nuget.pkg.github.com/vaquarkhan/index.json" \
  --name github --username USER --password PAT --store-password-in-clear-text
dotnet add package McpBastionSuite --version 0.2.0
```

---

## 5. Docker / GHCR / GitHub Action

```bash
docker pull ghcr.io/vaquarkhan/mcp-bastion-suite:0.2.0   # after Docker publish
docker build -t mcp-bastion-suite:local .               # uses requirements/engine.txt (==4.0.0)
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
Actions → Publish language adapters → version 0.2.0 → dry_run true, then false
git tag adapters/go/v0.2.0 && git push origin adapters/go/v0.2.0
Actions → Docker publish → tag 0.2.0
```

See [PUBLISHING.md](PUBLISHING.md).
