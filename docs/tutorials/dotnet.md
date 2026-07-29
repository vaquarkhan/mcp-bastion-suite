# Tutorial: .NET

The .NET adapter shells out to `mcp-bastion-suite`. Engine updates flow from PyPI.

## Install

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install -e .
cd adapters/dotnet && dotnet build
```

## Validate from C#

```csharp
var suite = new McpBastionSuite.BastionSuite("bastion.yaml");
var code = await suite.ValidateAsync();
Console.WriteLine(await suite.VersionAsync());
Console.WriteLine(McpBastionSuite.BastionSuite.EngineUpgradeHint());
```

## Protect a .NET MCP server

```bash
mcp-bastion-suite validate --config examples/frameworks/dotnet/bastion.yaml
mcp-bastion-suite serve --config bastion.yaml --proxy http://127.0.0.1:9000/mcp --http 8080
```

Point MCP clients at the Bastion port.  
Example: [examples/frameworks/dotnet](../../examples/frameworks/dotnet/).
