# Publishing guide (standard practice)

Two different products:

| Product | Repo | What you publish |
|---------|------|------------------|
| **Engine** | [MCP-Bastion](https://github.com/vaquarkhan/MCP-Bastion) | PyPI `mcp-bastion-python` (+ optional `@mcp-bastion/core` on npm) |
| **Suite (connectors)** | [mcp-bastion-suite](https://github.com/vaquarkhan/mcp-bastion-suite) | GitHub Packages (Maven / npm / NuGet), Go module tag, GHCR, GitHub Release, optional suite PyPI |

**Rule:** When the engine gets a new PyPI release, you do **not** need to republish Maven/npm just to “get” it. Adapters shell out to the CLI / sidecar. You **do** need to bump this repo’s dependency range/pin (already done for 4.x) and rebuild Docker/Action images.

---

## A. Auto-update: how engine 4.x flows into the suite

| Surface | Mechanism | Who bumps |
|---------|-----------|-----------|
| **App / venv** | `pip install -U "mcp-bastion-python>=4.0.0,<5"` | Consumers (or Dependabot) |
| **Suite `pyproject.toml`** | Range `>=4.0.0,<5` — allows any 4.x | Maintainers on **major** engine bumps |
| **`requirements/engine.txt`** | Exact pin `==4.0.0` for Docker / Action / CI | Maintainers on **each** engine release you want in images |
| **Language adapters** | Call `mcp-bastion-suite` CLI — no engine JAR/npm inside | Republish only when **adapter code** changes |

### Consumer upgrade (any language)

```bash
pip install -U "mcp-bastion-python>=4.0.0,<5"
pip install -U "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
mcp-bastion-suite --version
# expect: engine mcp-bastion-python 4.x.x
```

Java / Node / Go / .NET apps keep the same adapter coordinates; they pick up the new engine as soon as the CLI on PATH (or `MCP_BASTION_SUITE_CMD`) is upgraded.

### Maintainer: adopt a new engine patch (e.g. 4.0.1)

1. Edit `requirements/engine.txt` → `mcp-bastion-python==4.0.1`
2. Keep `pyproject.toml` range `>=4.0.0,<5` (no change unless major)
3. Commit, push `main`
4. Rebuild image: **Actions → Docker publish** (or tag `vX.Y.Z`)
5. Optional: bump suite Python version + republish adapters if you changed connector code

---

## B. Publish **all** suite adapters (one release)

Use this checklist every time you cut a connector release (e.g. `0.2.0`).

### 1. Preconditions

- [ ] `main` green on CI  
- [ ] Version string updated in: `pyproject.toml`, `src/mcp_bastion_suite/__init__.py`, adapter package files if needed (`adapters/typescript/package.json`, `adapters/java/pom.xml`, `adapters/dotnet/...csproj`, `adapters/go` module path tags)  
- [ ] `requirements/engine.txt` points at the engine you want in GHCR  

### 2. Dry-run adapters

GitHub → **Actions** → **Publish language adapters** → Run workflow:

| Input | Value |
|-------|-------|
| `version` | `0.2.0` |
| `dry_run` | `true` |

Confirms Maven package, npm pack, NuGet pack succeed without publishing.

### 3. Real publish (Maven + npm + NuGet + Release assets)

Same workflow with `dry_run: false`.

This does:

| Registry | Package | Standard consumer install |
|----------|---------|---------------------------|
| **Maven** (GitHub Packages) | `io.github.vaquarkhan:mcp-bastion-suite:0.2.0` | `pom.xml` + `settings.xml` with PAT (`read:packages`) |
| **npm** (GitHub Packages) | `@vaquarkhan/mcp-bastion-suite@0.2.0` | `.npmrc` scope → `npm.pkg.github.com` + PAT |
| **NuGet** (GitHub Packages) | `McpBastionSuite` 0.2.0 | `dotnet nuget add source` + PAT |
| **GitHub Release** | `v0.2.0` assets (JAR / `.tgz` / `.nupkg`) | Download without Packages auth |

### 4. Go module (manual — Go convention)

```bash
git tag adapters/go/v0.2.0
git push origin adapters/go/v0.2.0
```

Consumers:

```bash
go get github.com/vaquarkhan/mcp-bastion-suite/adapters/go@v0.2.0
```

### 5. Docker / GHCR

**Actions → Docker publish** → tag `0.2.0`  
(or `git tag v0.2.0 && git push origin v0.2.0` if that triggers the workflow)

```bash
docker pull ghcr.io/vaquarkhan/mcp-bastion-suite:0.2.0
```

### 6. Package visibility (standard GitHub Packages gotcha)

`GITHUB_TOKEN` often **cannot** make packages public. Either:

- Set repo secret **`PACKAGES_TOKEN`** (classic PAT: `write:packages` + `repo`), or  
- GitHub → Packages → each package → Package settings → Change visibility → Public  

### 7. Optional: suite CLI on PyPI

Not automated. If you want `pip install mcp-bastion-suite` without git:

```bash
cd mcp-bastion-suite
python -m build
twine upload dist/*
```

Engine stays on **MCP-Bastion**’s PyPI project only.

---

## C. Per-ecosystem install (standard practice)

### Python (engine + suite CLI)

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
# or after suite PyPI: pip install mcp-bastion-suite
mcp-bastion-suite doctor --suite-only
```

### Maven / Java / Kotlin / Spring

`~/.m2/settings.xml`:

```xml
<servers>
  <server>
    <id>github</id>
    <username>YOUR_GITHUB_USERNAME</username>
    <password>YOUR_PAT_WITH_read:packages</password>
  </server>
</servers>
```

`pom.xml`:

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
  <version>0.2.0</version>
</dependency>
```

Still install the **Python engine + suite CLI** on the machine (or container) that runs validate/scan.

### npm / Node / Nest

`.npmrc`:

```ini
@vaquarkhan:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_PAT
```

```bash
npm install @vaquarkhan/mcp-bastion-suite@0.2.0
```

In-process MCP wrap (`@mcp-bastion/core`) is published from the **engine** repo, not this suite.

### Go

```bash
go get github.com/vaquarkhan/mcp-bastion-suite/adapters/go@v0.2.0
```

### .NET

```bash
dotnet nuget add source "https://nuget.pkg.github.com/vaquarkhan/index.json" \
  --name github --username USER --password PAT --store-password-in-clear-text
dotnet add package McpBastionSuite --version 0.2.0
```

### GitHub Action

```yaml
- uses: vaquarkhan/mcp-bastion-suite@v0.2.0
  with:
    command: validate
    config: bastion.yaml
```

---

## D. What does **not** need a Maven/npm republish

| Change | Republish adapters? |
|--------|---------------------|
| New `mcp-bastion-python` 4.0.1 on PyPI | **No** — bump `engine.txt` + rebuild Docker; `pip install -U` for apps |
| Docs / examples only | **No** |
| Adapter API / CLI resolution bugfix | **Yes** — new suite version (e.g. 0.2.1) + Publish workflow |

---

## E. Quick “cut 0.2.0” command sheet

```text
1. Merge engine-4 support to main (CI green)
2. Actions → Publish language adapters → version=0.2.0 → dry_run=true
3. Actions → Publish language adapters → version=0.2.0 → dry_run=false
4. git tag adapters/go/v0.2.0 && git push origin adapters/go/v0.2.0
5. Actions → Docker publish → tag=0.2.0
6. Make GitHub Packages public (PACKAGES_TOKEN or UI)
7. Spot-check:
     pip install -U "mcp-bastion-python>=4.0.0,<5"
     mcp-bastion-suite --version
```

Consumer install matrix: [DOWNLOADS.md](DOWNLOADS.md). Engine pin policy: [PYPI_ENGINE.md](PYPI_ENGINE.md).
