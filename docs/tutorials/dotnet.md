# Tutorial: .NET

**Example:** [examples/frameworks/dotnet](../../examples/frameworks/dotnet/) · Data: `data/support_desk.json`

```bash
pip install "mcp-bastion-python>=4.0.0,<5"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
cd examples/frameworks/dotnet
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json
dotnet run --project Demo
```

```csharp
var suite = new McpBastionSuite.BastionSuite("bastion.yaml");
Console.WriteLine(await suite.VersionAsync());
await suite.ValidateAsync();
```

Runtime: proxy your .NET MCP on loopback through Bastion (`serve --proxy ...`). Use customer `cust_1002` / order `ord_55001` for smoke tests.
