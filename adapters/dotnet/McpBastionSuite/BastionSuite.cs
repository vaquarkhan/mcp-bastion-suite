using System.Diagnostics;
using System.Runtime.InteropServices;

namespace McpBastionSuite;

/// <summary>
/// Thin .NET connector. Bastion security logic comes from mcp-bastion-python on PyPI.
/// Resolves the suite CLI via MCP_BASTION_SUITE_CMD, local venv, PATH, or python -m.
/// </summary>
public sealed class BastionSuite
{
    private readonly string _configPath;
    private readonly string[] _command;

    public BastionSuite(string configPath, string? command = null)
    {
        _configPath = configPath;
        _command = ResolveCommand(command);
    }

    public async Task<int> ValidateAsync(CancellationToken ct = default)
    {
        var r = await RunCaptureAsync(ct, "validate", "--config", _configPath).ConfigureAwait(false);
        return r.ExitCode;
    }

    /// <summary>
    /// Scan a tool catalog. Exit code 1 often means high-severity findings (report may still be written).
    /// Does not throw solely because ExitCode != 0.
    /// </summary>
    public Task<CliResult> ScanAsync(
        string toolsPath,
        string? format = null,
        string? outputPath = null,
        CancellationToken ct = default)
    {
        var args = new List<string> { "scan", toolsPath };
        if (!string.IsNullOrWhiteSpace(format))
        {
            args.Add("--format");
            args.Add(format);
        }
        if (!string.IsNullOrWhiteSpace(outputPath))
        {
            args.Add("-o");
            args.Add(outputPath);
        }
        return RunCaptureAsync(ct, args.ToArray());
    }

    public async Task<string> VersionAsync(CancellationToken ct = default)
    {
        var r = await RunCaptureAsync(ct, "--version").ConfigureAwait(false);
        if (r.ExitCode != 0)
        {
            throw new InvalidOperationException(
                $"{CliMissingMessage()}\nExit {r.ExitCode}: {r.Output}");
        }
        return r.Output.Trim();
    }

    public static string EngineUpgradeHint() =>
        "pip install -U \"mcp-bastion-python>=4.0.0,<5\"";

    public static string CliMissingMessage() =>
        "Bastion CLI not found or not runnable.\n" +
        "  pip install \"mcp-bastion-python>=4.0.0,<5\"\n" +
        "  pip install git+https://github.com/vaquarkhan/mcp-bastion-suite.git\n" +
        "  Put Scripts/bin on PATH, or set MCP_BASTION_SUITE_CMD to the full path\n" +
        "  (Windows: .venv\\Scripts\\mcp-bastion-suite.exe)";

    private static string[] ResolveCommand(string? commandOverride)
    {
        if (!string.IsNullOrWhiteSpace(commandOverride))
        {
            return new[] { commandOverride.Trim() };
        }

        var env = Environment.GetEnvironmentVariable("MCP_BASTION_SUITE_CMD");
        if (!string.IsNullOrWhiteSpace(env))
        {
            return env.Trim().Split((char[]?)null, StringSplitOptions.RemoveEmptyEntries);
        }

        var cwd = Directory.GetCurrentDirectory();
        var isWin = RuntimeInformation.IsOSPlatform(OSPlatform.Windows);
        foreach (var venv in new[] { ".venv", "venv" })
        {
            var bin = isWin ? Path.Combine(cwd, venv, "Scripts") : Path.Combine(cwd, venv, "bin");
            var names = isWin
                ? new[] { "mcp-bastion-suite.exe", "mcp-bastion-suite.cmd" }
                : new[] { "mcp-bastion-suite" };
            foreach (var name in names)
            {
                var cand = Path.Combine(bin, name);
                if (File.Exists(cand))
                {
                    return new[] { cand };
                }
            }
        }

        // PATH resolution happens in Process.Start; prefer python -m as reliable fallback argv.
        var py = isWin ? "python" : "python3";
        return new[] { py, "-m", "mcp_bastion_suite" };
    }

    private async Task<CliResult> RunCaptureAsync(CancellationToken ct, params string[] args)
    {
        var psi = new ProcessStartInfo
        {
            FileName = _command[0],
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
        };
        for (var i = 1; i < _command.Length; i++)
        {
            psi.ArgumentList.Add(_command[i]);
        }
        foreach (var a in args)
        {
            psi.ArgumentList.Add(a);
        }

        Process p;
        try
        {
            p = Process.Start(psi)
                ?? throw new InvalidOperationException($"Could not start {_command[0]}");
        }
        catch (Exception ex)
        {
            throw new InvalidOperationException($"{CliMissingMessage()}\n{ex.Message}", ex);
        }

        using (p)
        {
            var stdout = await p.StandardOutput.ReadToEndAsync(ct).ConfigureAwait(false);
            var stderr = await p.StandardError.ReadToEndAsync(ct).ConfigureAwait(false);
            await p.WaitForExitAsync(ct).ConfigureAwait(false);
            return new CliResult(p.ExitCode, stdout + stderr);
        }
    }
}

/// <summary>CLI invocation result. Scan exit code 1 is often findings, not a crash.</summary>
public sealed record CliResult(int ExitCode, string Output);
