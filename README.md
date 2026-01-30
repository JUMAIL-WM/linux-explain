# Linux Command Explainer

A simple CLI tool to explain common Linux commands with usage examples and flag descriptions.

## Installation

```bash
npm install -g .
```

Or use directly:

```bash
node index.js <command>
```

## Usage

```bash
# Explain a specific command
explain rm

# List all available commands
explain list

# Show help
explain --help
```

## Examples

```bash
$ explain rm

📖 RM
──────────────────────────────────────────────────

Remove files or directories

Usage: rm [OPTIONS] FILE...

Common Flags:
  -r         Remove directories recursively
  -f         Force removal without prompting
  -i         Prompt before every removal
  -rf        Recursively force remove (dangerous!)

⚠️  Be careful! rm -rf can permanently delete files without recovery
```

## Supported Commands

- ls, cd, rm, cp, mv, mkdir, pwd
- cat, grep, find
- chmod, chown
- ps, kill
- tar, sudo

## License

MIT
