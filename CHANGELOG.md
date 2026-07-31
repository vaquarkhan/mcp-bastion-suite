# Changelog

## 0.2.0

- Adopt PyPI engine **mcp-bastion-python 4.x** (`>=4.0.0,<5`; pin `requirements/engine.txt` → `==4.0.0`).
- Document full publish matrix (Maven / npm / NuGet / Go / GHCR) in `docs/PUBLISHING.md`.

## 0.1.0

- Initial multi-language connector scaffold over PyPI `mcp-bastion-python`.
- CLI forwards to the engine; adapters for TypeScript, Java, Go, .NET.
- Docker + GitHub Action install the engine from PyPI only.
- Docs: tutorials matching mcp-test-suite coverage (YAML, Python, FastMCP, FastAPI, TypeScript, NestJS, Express, Fastify, Java, Spring Boot, Spring AI, Quarkus, Micronaut, Kotlin, Kotlin Spring, Ktor, Go, .NET, Rust, proxy).
- Examples: declarative + frameworks packs with shared support-desk sample data.
- README hero / architecture / multi-language / features JPG diagrams.
- Publish pipeline: GitHub Packages (Maven / npm / NuGet) + Release assets + Go module tags (`docs/PUBLISHING.md`).
- Pre-publish polish: honest DOWNLOADS status, TS `file:` example package, Docker CI smoke, e2e validate/scan, Go unit tests, `server.json`, hardened Maven version bump.
- Adapter parity: TS/Java/Go/.NET expose validate and scan; CLI resolution via env/venv/PATH/`python -m`; engine pin in `requirements/engine.txt`; doctor warns if `pip-audit` missing; demo `run_sql` text matches what static scan detects.
- Runnable examples: Java/Kotlin/Spring Boot Maven apps + NestJS Nest app (CI builds them).
