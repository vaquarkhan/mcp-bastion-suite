# YAML / declarative example

```bash
pip install "mcp-bastion-python>=3.3.1,<4"
pip install "git+https://github.com/vaquarkhan/mcp-bastion-suite.git"
mcp-bastion-suite validate --config bastion.yaml
mcp-bastion-suite scan data/tools.json --format json -o .bastion/scan/tools.json
mcp-bastion-suite doctor
```

Real catalog: [`data/tools.json`](./data/tools.json) · CRM rows: [`data/support_desk.json`](./data/support_desk.json).  
Tutorial: [docs/tutorials/yaml.md](../../docs/tutorials/yaml.md)
