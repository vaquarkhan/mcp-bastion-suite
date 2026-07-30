# .NET adapter

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e ../..
# Windows tip: set MCP_BASTION_SUITE_CMD to .venv\Scripts\mcp-bastion-suite.exe
dotnet build McpBastionSuite/McpBastionSuite.csproj
```

```csharp
var suite = new McpBastionSuite.BastionSuite("bastion.yaml");
await suite.ValidateAsync();
var scan = await suite.ScanAsync("data/tools.json", format: "json", outputPath: ".bastion/scan/tools.json");
// scan.ExitCode == 1 often means high-severity findings — not treated as a crash
Console.WriteLine(await suite.VersionAsync());
```
