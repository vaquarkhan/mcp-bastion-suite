using System.Diagnostics;

namespace McpBastionSuite;

/// <summary>
/// Thin .NET connector. Bastion security logic comes from mcp-bastion-python on PyPI.
/// </summary>
public sealed class BastionSuite
{
    private readonly string _configPath;
    private readonly string _command;

    public BastionSuite(string configPath, string? command = null)
    {
        _configPath = configPath;
        _command = command ?? "mcp-bastion-suite";
    }

    public async Task<int> ValidateAsync(CancellationToken ct = default)
    {
        return await RunAsync(ct, "validate", "--config", _configPath).ConfigureAwait(false);
    }

    public async Task<string> VersionAsync(CancellationToken ct = default)
    {
        var (code, output) = await RunCaptureAsync(ct, "--version").ConfigureAwait(false);
        if (code != 0)
        {
            throw new InvalidOperationException(
                "Bastion CLI failed. Install: pip install \"mcp-bastion-python>=3.3.1,<4\"");
        }
        return output.Trim();
    }

    public static string EngineUpgradeHint() =>
        "pip install -U \"mcp-bastion-python>=3.3.1,<4\"";

    private async Task<int> RunAsync(CancellationToken ct, params string[] args)
    {
        var (code, _) = await RunCaptureAsync(ct, args).ConfigureAwait(false);
        return code;
    }

    private async Task<(int Code, string Output)> RunCaptureAsync(CancellationToken ct, params string[] args)
    {
        var psi = new ProcessStartInfo
        {
            FileName = _command,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
        };
        foreach (var a in args)
        {
            psi.ArgumentList.Add(a);
        }

        using var p = Process.Start(psi)
            ?? throw new InvalidOperationException($"Could not start {_command}");
        var stdout = await p.StandardOutput.ReadToEndAsync(ct).ConfigureAwait(false);
        var stderr = await p.StandardError.ReadToEndAsync(ct).ConfigureAwait(false);
        await p.WaitForExitAsync(ct).ConfigureAwait(false);
        return (p.ExitCode, stdout + stderr);
    }
}
