package example;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.github.vaquarkhan.mcpbastionsuite.BastionSuite;
import java.nio.file.Files;
import java.nio.file.Path;

/**
 * Runnable Java demo: validate + scan via the suite adapter, then print sample CRM rows.
 *
 * <pre>
 *   cd adapters/java &amp;&amp; mvn -DskipTests install
 *   cd examples/frameworks/java
 *   mvn -q exec:java
 * </pre>
 */
public final class Demo {
    public static void main(String[] args) throws Exception {
        Path root = Path.of("").toAbsolutePath();
        Path config = root.resolve("bastion.yaml");
        Path tools = root.resolve("data").resolve("tools.json");
        Path desk = root.resolve("data").resolve("support_desk.json");
        Path scanOut = root.resolve(".bastion").resolve("scan").resolve("tools.json");
        Files.createDirectories(scanOut.getParent());

        BastionSuite suite = new BastionSuite(config);
        System.out.println(suite.versionOutput());
        int validate = suite.validate();
        if (validate != 0) {
            System.err.println("validate failed: " + validate);
            System.err.println(BastionSuite.engineUpgradeHint());
            System.exit(validate);
        }

        BastionSuite.CliResult scan = suite.scan(tools, "json", scanOut);
        System.out.println("scan exit (1 often = high findings): " + scan.exitCode());

        JsonNode customers = new ObjectMapper().readTree(desk.toFile()).path("customers");
        for (JsonNode c : customers) {
            if ("cust_1001".equals(c.path("id").asText())) {
                System.out.println("sample customer: " + c);
                break;
            }
        }
        System.out.println("OK: Java demo finished (engine from PyPI)");
    }
}
