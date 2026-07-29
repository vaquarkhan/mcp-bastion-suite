using McpBastionSuite;

var config = Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "..", "..", "..", "bastion.yaml"));
if (!File.Exists(config))
{
    config = Path.GetFullPath("bastion.yaml");
}

var suite = new BastionSuite(config);
Console.WriteLine(await suite.VersionAsync());
var code = await suite.ValidateAsync();
if (code != 0)
{
    Console.Error.WriteLine(BastionSuite.EngineUpgradeHint());
    return code;
}
Console.WriteLine("OK: bastion.yaml valid (engine from PyPI)");
return 0;
