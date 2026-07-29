# Downloads (v0.1.0)

Same publish matrix as [mcp-test-suite](https://github.com/vaquarkhan/mcp-test-suite) — connectors here; **engine on PyPI**.

| Registry | Package | Notes |
|----------|---------|--------|
| **PyPI (engine)** | [`mcp-bastion-python`](https://pypi.org/project/mcp-bastion-python/) | From [MCP-Bastion](https://github.com/vaquarkhan/MCP-Bastion) — required |
| **PyPI / git (suite CLI)** | `mcp-bastion-suite` | `pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"` |
| **Maven (GitHub Packages)** | `io.github.vaquarkhan:mcp-bastion-suite` | Java / Kotlin |
| **npm (GitHub Packages)** | `@vaquarkhan/mcp-bastion-suite` | TypeScript / Nest / Express / Fastify |
| **NuGet (GitHub Packages)** | `McpBastionSuite` | .NET |
| **Go modules** | `github.com/vaquarkhan/mcp-bastion-suite/adapters/go` | Go |
| **Release assets** | JAR / `.tgz` / `.nupkg` | After **Publish language adapters** workflow |
| **Docker / Action** | this repo | Dockerfile · `action.yml` |

GitHub Packages installs need a PAT with `read:packages`. Release assets do not.

---

## 0. Engine (required for every language)

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
mcp-bastion-suite --version
# → mcp-bastion-suite 0.1.0 (engine mcp-bastion-python 3.3.1)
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

`~/.m2/settings.xml` needs a GitHub PAT (`read:packages`). Or download the JAR from Releases.

---

## 2. Node / TypeScript — npm (GitHub Packages)

```ini
# .npmrc
@vaquarkhan:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_PAT
```

```bash
npm install @vaquarkhan/mcp-bastion-suite
```

Or install the `.tgz` from Releases.

---

## 3. Go — module (git tag)

```bash
go get github.com/vaquarkhan/mcp-bastion-suite/adapters/go@v0.1.0
```

Maintainer tag: `git tag adapters/go/v0.1.0 && git push origin adapters/go/v0.1.0`

---

## 4. .NET — NuGet (GitHub Packages)

```bash
dotnet nuget add source "https://nuget.pkg.github.com/vaquarkhan/index.json" \
  --name github --username USER --password PAT --store-password-in-clear-text
dotnet add package McpBastionSuite --version 0.1.0
```

---

## 5. Docker / GitHub Action

```bash
docker build -t mcp-bastion-suite:local .
docker run --rm mcp-bastion-suite:local --version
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
```

See [PUBLISHING.md](PUBLISHING.md).
