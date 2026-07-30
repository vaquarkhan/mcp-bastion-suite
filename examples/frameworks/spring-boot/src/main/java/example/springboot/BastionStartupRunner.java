package example.springboot;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.github.vaquarkhan.mcpbastionsuite.BastionSuite;
import java.nio.file.Files;
import java.nio.file.Path;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/** On startup: validate policy, scan tool catalog, print sample customer cust_1001. */
@Component
public class BastionStartupRunner implements CommandLineRunner {
    private final ObjectMapper mapper = new ObjectMapper();

    @Override
    public void run(String... args) throws Exception {
        Path root = Path.of("").toAbsolutePath();
        Path config = root.resolve("bastion.yaml");
        Path tools = root.resolve("data").resolve("tools.json");
        Path desk = root.resolve("data").resolve("support_desk.json");
        Path scanOut = root.resolve(".bastion").resolve("scan").resolve("tools.json");
        Files.createDirectories(scanOut.getParent());

        BastionSuite suite = new BastionSuite(config);
        System.out.println(suite.versionOutput());
        int code = suite.validate();
        if (code != 0) {
            throw new IllegalStateException(
                    "validate failed: " + code + " — " + BastionSuite.engineUpgradeHint());
        }

        BastionSuite.CliResult scan = suite.scan(tools, "json", scanOut);
        System.out.println("scan exit (1 often = high findings): " + scan.exitCode());

        JsonNode customers = mapper.readTree(desk.toFile()).path("customers");
        for (JsonNode c : customers) {
            if ("cust_1001".equals(c.path("id").asText())) {
                System.out.println("sample customer: " + c);
                break;
            }
        }
        System.out.println("OK: Spring Boot demo finished (engine from PyPI)");
    }
}
