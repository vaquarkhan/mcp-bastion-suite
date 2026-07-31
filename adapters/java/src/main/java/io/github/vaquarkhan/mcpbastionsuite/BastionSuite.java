package io.github.vaquarkhan.mcpbastionsuite;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.TimeUnit;

/**
 * Java adapter: invokes the PyPI-backed {@code mcp-bastion-suite} CLI.
 * Bastion security logic is never reimplemented here — upgrade the engine with pip.
 */
public final class BastionSuite {
    private final Path configPath;
    private final List<String> suiteCommand;

    public BastionSuite(Path configPath) {
        this(configPath, null);
    }

    /**
     * @param suiteCommand explicit CLI (e.g. full path to {@code .venv\\Scripts\\mcp-bastion-suite.exe}),
     *                     or {@code null} to resolve via {@code MCP_BASTION_SUITE_CMD} / PATH / venv / {@code python -m}.
     */
    public BastionSuite(Path configPath, String suiteCommand) {
        this.configPath = configPath;
        this.suiteCommand = suiteCommand != null && !suiteCommand.isBlank()
                ? List.of(suiteCommand.trim())
                : resolveSuiteCommand();
    }

    /** Run {@code validate} against the shared bastion.yaml. Returns CLI exit code. */
    public int validate() throws Exception {
        return run(List.of("validate", "--config", configPath.toString())).exitCode();
    }

    /**
     * Scan a tool catalog. Exit code {@code 1} often means high-severity findings
     * (report may still be written) — callers should inspect the code, not only throw.
     */
    public CliResult scan(Path toolsJson) throws Exception {
        return scan(toolsJson, null, null);
    }

    public CliResult scan(Path toolsJson, String format, Path output) throws Exception {
        List<String> args = new ArrayList<>();
        args.add("scan");
        args.add(toolsJson.toString());
        if (format != null && !format.isBlank()) {
            args.add("--format");
            args.add(format);
        }
        if (output != null) {
            args.add("-o");
            args.add(output.toString());
        }
        return runCapture(args);
    }

    public int doctor() throws Exception {
        return run(List.of("doctor")).exitCode();
    }

    public int doctorSuiteOnly() throws Exception {
        return run(List.of("doctor", "--suite-only")).exitCode();
    }

    public String versionOutput() throws Exception {
        CliResult r = runCapture(List.of("--version"));
        if (r.exitCode() != 0) {
            throw new IllegalStateException(cliMissingMessage() + "\n" + r.combined());
        }
        return r.combined().trim();
    }

    public static String engineUpgradeHint() {
        return "pip install -U \"mcp-bastion-python>=4.0.0,<5\"";
    }

    public static String cliMissingMessage() {
        return "Bastion CLI not found or not runnable.\n"
                + "  1) pip install \"mcp-bastion-python>=4.0.0,<5\"\n"
                + "  2) pip install git+https://github.com/vaquarkhan/mcp-bastion-suite.git\n"
                + "  3) Put the Scripts/bin directory on PATH, or set MCP_BASTION_SUITE_CMD to the full path\n"
                + "     (Windows: .venv\\Scripts\\mcp-bastion-suite.exe)";
    }

    static List<String> resolveSuiteCommand() {
        String env = System.getenv("MCP_BASTION_SUITE_CMD");
        if (env != null && !env.isBlank()) {
            return List.of(env.trim().split("\\s+"));
        }
        Path cwd = Path.of("").toAbsolutePath();
        boolean windows = System.getProperty("os.name", "").toLowerCase(Locale.ROOT).contains("win");
        String[] names = windows
                ? new String[]{"mcp-bastion-suite.exe", "mcp-bastion-suite.cmd"}
                : new String[]{"mcp-bastion-suite"};
        for (String venv : List.of(".venv", "venv")) {
            Path bin = windows ? cwd.resolve(venv).resolve("Scripts") : cwd.resolve(venv).resolve("bin");
            for (String name : names) {
                Path cand = bin.resolve(name);
                if (Files.isRegularFile(cand)) {
                    return List.of(cand.toString());
                }
            }
        }
        // Prefer bare name if PATH will resolve it at spawn time; also try python -m fallback later on failure.
        return List.of("mcp-bastion-suite");
    }

    private CliResult run(List<String> args) throws Exception {
        CliResult r = runCapture(args);
        // inheritIO alternative: still return code; stdout already captured for errors
        return r;
    }

    private CliResult runCapture(List<String> args) throws Exception {
        try {
            return spawn(suiteCommand, args);
        } catch (Exception first) {
            // Fallback when bare name is not on PATH: python -m mcp_bastion_suite
            List<String> py = pythonModuleCommand();
            try {
                return spawn(py, args);
            } catch (Exception second) {
                throw new IllegalStateException(cliMissingMessage() + "\n" + first.getMessage(), first);
            }
        }
    }

    private static List<String> pythonModuleCommand() {
        boolean windows = System.getProperty("os.name", "").toLowerCase(Locale.ROOT).contains("win");
        return List.of(windows ? "python" : "python3", "-m", "mcp_bastion_suite");
    }

    private static CliResult spawn(List<String> command, List<String> args) throws Exception {
        List<String> cmd = new ArrayList<>(command);
        cmd.addAll(args);
        ProcessBuilder pb = new ProcessBuilder(cmd);
        pb.redirectErrorStream(false);
        Process p;
        try {
            p = pb.start();
        } catch (Exception e) {
            throw e;
        }
        StringBuilder out = new StringBuilder();
        StringBuilder err = new StringBuilder();
        try (BufferedReader ro = new BufferedReader(new InputStreamReader(p.getInputStream(), StandardCharsets.UTF_8));
             BufferedReader re = new BufferedReader(new InputStreamReader(p.getErrorStream(), StandardCharsets.UTF_8))) {
            String line;
            while ((line = ro.readLine()) != null) {
                out.append(line).append('\n');
            }
            while ((line = re.readLine()) != null) {
                err.append(line).append('\n');
            }
        }
        if (!p.waitFor(120, TimeUnit.SECONDS)) {
            p.destroyForcibly();
            throw new IllegalStateException("Bastion CLI timed out.\n" + cliMissingMessage());
        }
        return new CliResult(p.exitValue(), out.toString(), err.toString());
    }

    /** Captured CLI invocation result (scan may exit 1 with findings). */
    public record CliResult(int exitCode, String stdout, String stderr) {
        public String combined() {
            return stdout + stderr;
        }
    }
}
