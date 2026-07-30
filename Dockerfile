# syntax=docker/dockerfile:1
# Bastion engine is always installed from PyPI — rebuild to pick up new releases.
FROM python:3.12-slim

WORKDIR /app

# Default: exact pin from requirements/engine.txt (reproducible security image).
# Override with e.g. --build-arg BASTION_ENGINE_SPEC="mcp-bastion-python>=3.3.1,<4"
ARG BASTION_ENGINE_SPEC=""

COPY requirements/engine.txt /tmp/engine.txt
RUN if [ -n "${BASTION_ENGINE_SPEC}" ]; then \
      pip install --no-cache-dir "${BASTION_ENGINE_SPEC}"; \
    else \
      pip install --no-cache-dir -r /tmp/engine.txt; \
    fi

COPY pyproject.toml README.md LICENSE NOTICE ./
COPY src ./src
COPY bastion.yaml.example ./
COPY examples ./examples

RUN pip install --no-cache-dir .

ENTRYPOINT ["mcp-bastion-suite"]
CMD ["--help"]
