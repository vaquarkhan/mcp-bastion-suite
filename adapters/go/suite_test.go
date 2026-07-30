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
}

func TestEngineUpgradeHint(t *testing.T) {
	hint := EngineUpgradeHint()
	if !strings.Contains(hint, "mcp-bastion-python") {
		t.Fatalf("hint missing engine package: %q", hint)
	}
}

func TestVersionMissingBinary(t *testing.T) {
	s := NewWithCommand("bastion.yaml", "mcp-bastion-suite-not-installed-xyz")
	_, err := s.Version(context.Background())
	if err == nil {
		t.Fatal("expected error when CLI binary is missing")
	}
	msg := err.Error()
	if !strings.Contains(msg, "PATH") && !strings.Contains(msg, "MCP_BASTION_SUITE_CMD") && !strings.Contains(msg, "not found") && !strings.Contains(msg, "executable") {
		// Accept either resolve message or OS exec error wrapping cli hint
		if !strings.Contains(msg, "pip install") {
			t.Fatalf("error should mention install/PATH: %v", err)
		}
	}
}

func TestScanArgsShape(t *testing.T) {
	s := NewWithCommand("bastion.yaml", "mcp-bastion-suite-not-installed-xyz")
	_, err := s.Scan(context.Background(), "tools.json", "--format", "json")
	if err == nil {
		t.Fatal("expected spawn error for missing binary")
	}
}
