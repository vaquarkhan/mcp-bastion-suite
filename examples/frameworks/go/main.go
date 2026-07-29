package main

import (
	"context"
	"fmt"
	"log"
	"path/filepath"

	bastionsuite "github.com/vaquarkhan/mcp-bastion-suite/adapters/go"
)

func main() {
	cfg, _ := filepath.Abs("bastion.yaml")
	s := bastionsuite.New(cfg)
	ctx := context.Background()
	v, err := s.Version(ctx)
	if err != nil {
		log.Fatalf("%v\n%s", err, bastionsuite.EngineUpgradeHint())
	}
	fmt.Println(v)
	if err := s.Validate(ctx); err != nil {
		log.Fatal(err)
	}
	fmt.Println("OK: bastion.yaml valid (engine from PyPI)")
}
