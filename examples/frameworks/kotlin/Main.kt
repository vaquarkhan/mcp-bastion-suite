import io.github.vaquarkhan.mcpbastionsuite.BastionSuite
import java.nio.file.Path

fun main() {
    val suite = BastionSuite(Path.of("bastion.yaml"))
    println(suite.versionOutput())
    check(suite.validate() == 0) { BastionSuite.engineUpgradeHint() }
    println("OK: policy valid (mcp-bastion-python from PyPI)")
}
