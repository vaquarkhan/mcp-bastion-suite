// Package bastionsuite is a thin Go connector for MCP-Bastion.
// Security enforcement comes from mcp-bastion-python on PyPI — never reimplemented here.
package bastionsuite

import (
	"bytes"
	"context"
	"fmt"
	"os/exec"
	"time"
)

// Suite invokes the PyPI-backed mcp-bastion-suite CLI.
type Suite struct {
	ConfigPath string
	Command    string
}

func New(configPath string) *Suite {
	return &Suite{ConfigPath: configPath, Command: "mcp-bastion-suite"}
}

func (s *Suite) cmdName() string {
	if s.Command == "" {
		return "mcp-bastion-suite"
	}
	return s.Command
}

// Validate runs policy validation via the PyPI engine CLI.
func (s *Suite) Validate(ctx context.Context) error {
	return s.run(ctx, "validate", "--config", s.ConfigPath)
}

// Version returns suite + engine version strings from the CLI.
func (s *Suite) Version(ctx context.Context) (string, error) {
	ctx, cancel := context.WithTimeout(ctx, 60*time.Second)
	defer cancel()
	cmd := exec.CommandContext(ctx, s.cmdName(), "--version")
	var buf bytes.Buffer
	cmd.Stdout = &buf
	cmd.Stderr = &buf
	if err := cmd.Run(); err != nil {
		return "", fmt.Errorf("bastion CLI: %w — install mcp-bastion-python from PyPI", err)
	}
	return buf.String(), nil
}

func (s *Suite) run(ctx context.Context, args ...string) error {
	ctx, cancel := context.WithTimeout(ctx, 120*time.Second)
	defer cancel()
	cmd := exec.CommandContext(ctx, s.cmdName(), args...)
	out, err := cmd.CombinedOutput()
	if err != nil {
		return fmt.Errorf("%w: %s", err, string(out))
	}
	return nil
}

// EngineUpgradeHint documents how Bastion updates flow from PyPI.
func EngineUpgradeHint() string {
	return `pip install -U "mcp-bastion-python>=3.3.1,<4"`
}
