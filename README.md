# Loading Claude Skills in Daytona

*Based off of [this guide](https://www.daytona.io/docs/en/guides/claude/claude-code-run-tasks-stream-logs-sandbox/)* by Daytona

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

To run + pretty print output (with jq):

```bash
bun run index.ts 2>/dev/null | grep --line-buffered '^{' | jq --unbuffered .
```

> Requires DAYTONA_API_KEY and ANTHROPIC_API_KEY

## What this does

1. Installs Claude Code in the sandbox
2. Installs the Daydreams Skills marketplace + installs the lucid-agents-sdk plugin from that marketplace
3. Prompts Claude to load the skill and tell us about it
