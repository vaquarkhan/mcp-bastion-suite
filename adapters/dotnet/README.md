# .NET adapter

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e ../..
dotnet build
```

```csharp
var suite = new McpBastionSuite.BastionSuite("bastion.yaml");
await suite.ValidateAsync();
Console.WriteLine(await suite.VersionAsync());
```

Engine upgrades: `pip install -U "mcp-bastion-python>=3.3.1,<4"`.
