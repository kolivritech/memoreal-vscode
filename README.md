# Memoreal — AI Agent Memory & 32-Tool Code Graph

Persistent deterministic memory (`encode_memory`, `recall_memories`, `build_context`, `Supersedes` belief revision) and **32 polyglot AST code-intelligence tools** (`search_code`, `find_references`, `impact`, `call_tree`, `root_cause`, `test_gaps`, `bootstrap_project`) for **VS Code, Cursor, Windsurf, Kiro, Trae, and VSCodium**.

- **500 / 500 (100.0%)** on `LongMemEval` in **12.9 ms** p50 recall
- **102 / 102 (100.0%)** on Hebrew `LongMemEval` across 15 languages
- **$0 external LLM token tax** on write and recall
- **Free Starter:** 1,000 API calls / 30 days at [memoreal.kolivri.com](https://memoreal.kolivri.com)

## Quick Start

1. Install this extension — it automatically registers the **Memoreal Memory & Code Graph** MCP server via `vscode.lm.registerMcpServerDefinitionProvider`.
2. Run **`Memoreal: Run 1-Command Setup & Browser Pairing`** from the Command Palette (`Cmd+Shift+P` / `Ctrl+Shift+P`), or run in any terminal:
   ```bash
   npx -y @kolivri/memoreal-mcp setup
   ```
3. Optional local rule drift check across `CLAUDE.md`, `AGENTS.md`, and `.cursorrules`:
   ```bash
   npx -y @kolivri/memoreal-mcp audit
   ```

## Links
- Cloud Portal & Memory Explorer: [https://memoreal.kolivri.com](https://memoreal.kolivri.com)
- Documentation: [https://memoreal.kolivri.com/docs](https://memoreal.kolivri.com/docs)
- Core MCP Server: [https://github.com/kolivritech/memoreal-mcp](https://github.com/kolivritech/memoreal-mcp)
