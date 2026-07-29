# syntax=docker/dockerfile:1
# Bastion engine is always installed from PyPI — rebuild to pick up new releases.
FROM python:3.12-slim

WORKDIR /app

# Pin compatible range; rebuild image (or bump lower bound) when Bastion publishes.
ARG BASTION_ENGINE_SPEC="mcp-bastion-python>=3.3.1,<4"

RUN pip install --no-cache-dir "${BASTION_ENGINE_SPEC}"

COPY pyproject.toml README.md LICENSE NOTICE ./
COPY src ./src
COPY bastion.yaml.example ./
COPY examples ./examples

RUN pip install --no-cache-dir .

ENTRYPOINT ["mcp-bastion-suite"]
CMD ["--help"]
