// Package bastionsuite is a thin Go connector for MCP-Bastion.
// Security enforcement comes from mcp-bastion-python on PyPI — never reimplemented here.
package bastionsuite

import (
	"bytes"
	"context"
	"errors"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"time"
)

// Suite invokes the PyPI-backed mcp-bastion-suite CLI.
type Suite struct {
	ConfigPath string
	// Command is an explicit binary path or empty to auto-resolve.
	Command string
	argv    []string // resolved launch argv (binary or python -m …)
}

// Result is a completed CLI invocation. Scan may return ExitCode 1 with findings.
type Result struct {
	ExitCode int
	Output   string
}

func New(configPath string) *Suite {
	return &Suite{ConfigPath: configPath}
}

func NewWithCommand(configPath, command string) *Suite {
	return &Suite{ConfigPath: configPath, Command: command}
}

func (s *Suite) resolve() ([]string, error) {
	if len(s.argv) > 0 {
		return s.argv, nil
	}
	if s.Command != "" {
		s.argv = []string{s.Command}
		return s.argv, nil
	}
	if env := strings.TrimSpace(os.Getenv("MCP_BASTION_SUITE_CMD")); env != "" {
		s.argv = strings.Fields(env)
		return s.argv, nil
	}
	if p := findInVenv(); p != "" {
		s.argv = []string{p}
		return s.argv, nil
	}
	if p, err := exec.LookPath("mcp-bastion-suite"); err == nil {
		s.argv = []string{p}
		return s.argv, nil
	}
	py := "python3"
	if runtime.GOOS == "windows" {
		py = "python"
	}
	if p, err := exec.LookPath(py); err == nil {
		s.argv = []string{p, "-m", "mcp_bastion_suite"}
		return s.argv, nil
	}
	return nil, errors.New(cliMissingMessage())
}

func findInVenv() string {
	cwd, err := os.Getwd()
	if err != nil {
		return ""
	}
	var names []string
	if runtime.GOOS == "windows" {
		names = []string{
			filepath.Join(".venv", "Scripts", "mcp-bastion-suite.exe"),
			filepath.Join("venv", "Scripts", "mcp-bastion-suite.exe"),
		}
	} else {
		names = []string{
			filepath.Join(".venv", "bin", "mcp-bastion-suite"),
			filepath.Join("venv", "bin", "mcp-bastion-suite"),
		}
	}
	for _, rel := range names {
		p := filepath.Join(cwd, rel)
		if st, err := os.Stat(p); err == nil && !st.IsDir() {
			return p
		}
	}
	return ""
}

func cliMissingMessage() string {
	return "Bastion CLI not found. Install the suite and put it on PATH, or set MCP_BASTION_SUITE_CMD:\n" +
		`  pip install "mcp-bastion-python>=4.0.0,<5"` + "\n" +
		`  pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"` + "\n" +
		"  # Windows: .venv\\Scripts\\mcp-bastion-suite.exe"
}

// Validate runs policy validation via the PyPI engine CLI.
func (s *Suite) Validate(ctx context.Context) error {
	r, err := s.Run(ctx, "validate", "--config", s.ConfigPath)
	if err != nil {
		return err
	}
	if r.ExitCode != 0 {
		return fmt.Errorf("validate failed (exit %d): %s", r.ExitCode, r.Output)
	}
	return nil
}

// Scan runs a tool-catalog scan. ExitCode 1 often means high-severity findings
// (not a launch failure) — check ExitCode and Output; err is only for spawn/resolve failures.
func (s *Suite) Scan(ctx context.Context, toolsPath string, extraArgs ...string) (Result, error) {
	args := append([]string{"scan", toolsPath}, extraArgs...)
	return s.Run(ctx, args...)
}

// Version returns suite + engine version strings from the CLI.
func (s *Suite) Version(ctx context.Context) (string, error) {
	r, err := s.Run(ctx, "--version")
	if err != nil {
		return "", err
	}
	if r.ExitCode != 0 {
		return "", fmt.Errorf("bastion CLI --version exit %d: %s\n%s", r.ExitCode, r.Output, cliMissingMessage())
	}
	return strings.TrimSpace(r.Output), nil
}

// Run executes an arbitrary suite CLI invocation and returns the exit code.
func (s *Suite) Run(ctx context.Context, args ...string) (Result, error) {
	argv, err := s.resolve()
	if err != nil {
		return Result{}, err
	}
	ctx, cancel := context.WithTimeout(ctx, 120*time.Second)
	defer cancel()
	cmd := exec.CommandContext(ctx, argv[0], append(argv[1:], args...)...)
	var buf bytes.Buffer
	cmd.Stdout = &buf
	cmd.Stderr = &buf
	runErr := cmd.Run()
	code := 0
	if cmd.ProcessState != nil {
		code = cmd.ProcessState.ExitCode()
	} else if runErr != nil {
		var ee *exec.ExitError
		if errors.As(runErr, &ee) {
			code = ee.ExitCode()
		} else {
			return Result{}, fmt.Errorf("%w\n%s", runErr, cliMissingMessage())
		}
	}
	return Result{ExitCode: code, Output: buf.String()}, nil
}

// EngineUpgradeHint documents how Bastion updates flow from PyPI.
func EngineUpgradeHint() string {
	return `pip install -U "mcp-bastion-python>=4.0.0,<5"`
}
