# Tutorial: Go

The Go adapter invokes `mcp-bastion-suite` (PyPI-backed). Runtime protect Go MCP servers with the Bastion proxy.

## Install

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e .
cd adapters/go && go test ./...
```

## Validate from Go

```go
package main

import (
	"context"
	"fmt"
	"log"

	bastionsuite "github.com/vaquarkhan/mcp-bastion-suite/adapters/go"
)

func main() {
	s := bastionsuite.New("bastion.yaml")
	if err := s.Validate(context.Background()); err != nil {
		log.Fatal(err)
	}
	v, _ := s.Version(context.Background())
	fmt.Println(v)
	fmt.Println(bastionsuite.EngineUpgradeHint())
}
```

## Protect a Go MCP server

```bash
# Upstream Go MCP on :9000, Bastion on :8080
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Example: [examples/frameworks/go](../../examples/frameworks/go/).
