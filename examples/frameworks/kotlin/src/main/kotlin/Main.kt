import io.github.vaquarkhan.mcpbastionsuite.BastionSuite
import java.nio.file.Files
import java.nio.file.Path

/**
 * Runnable Kotlin demo.
 *
 *   cd adapters/java && mvn -DskipTests install
 *   cd examples/frameworks/kotlin && mvn -q exec:java
 */
fun main() {
    val root = Path.of("").toAbsolutePath()
    val config = root.resolve("bastion.yaml")
    val tools = root.resolve("data").resolve("tools.json")
    val scanOut = root.resolve(".bastion").resolve("scan").resolve("tools.json")
    Files.createDirectories(scanOut.parent)

    val suite = BastionSuite(config)
    println(suite.versionOutput())
    check(suite.validate() == 0) { BastionSuite.engineUpgradeHint() }

    val scan = suite.scan(tools, "json", scanOut)
    println("scan exit (1 often = high findings): ${scan.exitCode()}")
    println("OK: Kotlin demo finished (engine from PyPI)")
}
