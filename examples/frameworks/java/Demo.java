package example;

import io.github.vaquarkhan.mcpbastionsuite.BastionSuite;
import java.nio.file.Path;

/** Demo: validate shared bastion.yaml via PyPI-backed CLI. */
public final class Demo {
    public static void main(String[] args) throws Exception {
        Path config = Path.of("bastion.yaml");
        BastionSuite suite = new BastionSuite(config);
        System.out.println(suite.versionOutput());
        int code = suite.validate();
        if (code != 0) {
            System.err.println("validate failed: " + code);
            System.err.println(BastionSuite.engineUpgradeHint());
            System.exit(code);
        }
        System.out.println("OK: bastion.yaml valid (engine from PyPI)");
    }
}
