import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import Module from "node:module";

test("package.json has valid MCP provider schema and zero PII", () => {
  const raw = fs.readFileSync(new URL("../package.json", import.meta.url), "utf8");
  assert.ok(!raw.includes("@kolivri.com"), "zero personal emails in manifest");
  const pkg = JSON.parse(raw);
  assert.equal(pkg.name, "memoreal-mcp");
  assert.equal(pkg.publisher, "kolivri");
  assert.equal(pkg.contributes.mcpServerDefinitionProviders[0].id, "memoreal.mcpProvider");
  assert.equal(pkg.contributes.commands.length, 3);
  assert.ok(fs.existsSync(new URL("../icon.png", import.meta.url)), "icon.png exists");
});

test("extension.js registers MCP stdio definition and commands cleanly", () => {
  const registeredCommands = new Map();
  let registeredProvider = null;
  const sentTerminalCmds = [];
  let openedUrl = null;

  const mockVscode = {
    EventEmitter: class { constructor() { this.event = () => {}; } dispose() {} },
    McpStdioServerDefinition: class {
      constructor(label, command, args, env, version) {
        this.label = label; this.command = command; this.args = args; this.env = env; this.version = version;
      }
    },
    lm: {
      registerMcpServerDefinitionProvider(id, provider) {
        registeredProvider = { id, provider };
        return { dispose() {} };
      }
    },
    commands: {
      registerCommand(id, fn) { registeredCommands.set(id, fn); return { dispose() {} }; },
      executeCommand(id) { return registeredCommands.get(id)?.(); }
    },
    window: {
      createTerminal() { return { show() {}, sendText(cmd) { sentTerminalCmds.push(cmd); } }; },
      showInformationMessage() { return Promise.resolve(undefined); }
    },
    env: { openExternal(u) { openedUrl = u; } },
    Uri: { parse(s) { return s; } }
  };

  const origLoad = Module._load;
  Module._load = function(req, parent, isMain) {
    if (req === "vscode") return mockVscode;
    return origLoad.call(this, req, parent, isMain);
  };
  try {
    const ext = Module.createRequire(import.meta.url)("../extension.js");
    const subs = [];
    const state = new Map();
    ext.activate({
      subscriptions: subs,
      globalState: { get: (k) => state.get(k), update: (k, v) => state.set(k, v) }
    });
    assert.equal(registeredProvider.id, "memoreal.mcpProvider");
    const defs = registeredProvider.provider.provideMcpServerDefinitions();
    assert.equal(defs.length, 1);
    assert.equal(defs[0].command, "npx");
    assert.deepEqual(defs[0].args, ["-y", "@kolivri/memoreal-mcp@latest"]);
    registeredCommands.get("memoreal.setup")();
    registeredCommands.get("memoreal.audit")();
    registeredCommands.get("memoreal.openDashboard")();
    assert.deepEqual(sentTerminalCmds, [
      "npx -y @kolivri/memoreal-mcp@latest setup",
      "npx -y @kolivri/memoreal-mcp@latest audit"
    ]);
    assert.equal(openedUrl, "https://memoreal.kolivri.com/account");
  } finally {
    Module._load = origLoad;
  }
});
