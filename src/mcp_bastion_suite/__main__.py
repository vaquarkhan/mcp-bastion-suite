"""Allow ``python -m mcp_bastion_suite`` when the console script is not on PATH."""

from mcp_bastion_suite.cli import main

raise SystemExit(main())
