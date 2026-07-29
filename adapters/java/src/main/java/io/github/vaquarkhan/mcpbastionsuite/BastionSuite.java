package io.github.vaquarkhan.mcpbastionsuite;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.TimeUnit;

/**
 * Java adapter: invokes the PyPI {@code mcp-bastion} / {@code mcp-bastion-suite} CLI.
 * Bastion security logic is never reimplemented in Java — upgrade the engine with pip.
 */
public final class BastionSuite {
    private final Path configPath;
    private final String suiteCommand;

    public BastionSuite(Path configPath) {
        this(configPath, "mcp-bastion-suite");
    }

    public BastionSuite(Path configPath, String suiteCommand) {
        this.configPath = configPath;
        this.suiteCommand = suiteCommand;
    }

    /** Run {@code validate} against the shared bastion.yaml via the PyPI-backed CLI. */
    public int validate() throws Exception {
        return run(List.of("validate", "--config", configPath.toString()));
    }

    public int doctor() throws Exception {
        return run(List.of("doctor"));
    }

    public String versionOutput() throws Exception {
        ProcessBuilder pb = new ProcessBuilder(suiteCommand, "--version");
        pb.redirectErrorStream(true);
        Process p = pb.start();
        StringBuilder out = new StringBuilder();
        try (BufferedReader r = new BufferedReader(new InputStreamReader(p.getInputStream(), StandardCharsets.UTF_8))) {
            String line;
            while ((line = r.readLine()) != null) {
                out.append(line).append('\n');
            }
        }
        p.waitFor(60, TimeUnit.SECONDS);
        return out.toString().trim();
    }

    private int run(List<String> args) throws Exception {
        List<String> cmd = new ArrayList<>();
        cmd.add(suiteCommand);
        cmd.addAll(args);
        ProcessBuilder pb = new ProcessBuilder(cmd);
        pb.inheritIO();
        Process p = pb.start();
        if (!p.waitFor(120, TimeUnit.SECONDS)) {
            p.destroyForcibly();
            throw new IllegalStateException("Bastion CLI timed out — is mcp-bastion-python installed from PyPI?");
        }
        return p.exitValue();
    }

    public static String engineUpgradeHint() {
        return "pip install -U \"mcp-bastion-python>=3.3.1,<4\"";
    }
}
