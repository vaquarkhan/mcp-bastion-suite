package bastionsuite

import (
	"context"
	"strings"
	"testing"
)

func TestNew(t *testing.T) {
	s := New("bastion.yaml")
	if s.ConfigPath != "bastion.yaml" {
		t.Fatalf("ConfigPath: got %q", s.ConfigPath)
	}
	if s.Command != "mcp-bastion-suite" {
		t.Fatalf("Command: got %q", s.Command)
	}
	if s.cmdName() != "mcp-bastion-suite" {
		t.Fatalf("cmdName: got %q", s.cmdName())
	}
}

func TestEngineUpgradeHint(t *testing.T) {
	hint := EngineUpgradeHint()
	if !strings.Contains(hint, "mcp-bastion-python") {
		t.Fatalf("hint missing engine package: %q", hint)
	}
}

func TestVersionMissingBinary(t *testing.T) {
	s := &Suite{Command: "mcp-bastion-suite-not-installed-xyz"}
	_, err := s.Version(context.Background())
	if err == nil {
		t.Fatal("expected error when CLI binary is missing")
	}
	if !strings.Contains(err.Error(), "PyPI") {
		t.Fatalf("error should mention PyPI install hint: %v", err)
	}
}
