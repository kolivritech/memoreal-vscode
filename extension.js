"use strict";
const vscode = require("vscode");

function activate(context) {
  const providerId = "memoreal.mcpProvider";
  if (vscode.lm && typeof vscode.lm.registerMcpServerDefinitionProvider === "function" && typeof vscode.McpStdioServerDefinition === "function") {
    const didChange = new vscode.EventEmitter();
    const provider = {
      onDidChangeMcpServerDefinitions: didChange.event,
      provideMcpServerDefinitions() {
        return [
          new vscode.McpStdioServerDefinition(
            "Memoreal Memory & Code Graph",
            "npx",
            ["-y", "@kolivri/memoreal-mcp@latest"],
            {},
            "1.1.0"
          )
        ];
      },
      resolveMcpServerDefinition(server) {
        return server;
      }
    };
    context.subscriptions.push(didChange, vscode.lm.registerMcpServerDefinitionProvider(providerId, provider));
  }

  context.subscriptions.push(
    vscode.commands.registerCommand("memoreal.setup", () => {
      const term = vscode.window.createTerminal({ name: "Memoreal Setup" });
      term.show();
      term.sendText("npx -y @kolivri/memoreal-mcp@latest setup");
    }),
    vscode.commands.registerCommand("memoreal.audit", () => {
      const term = vscode.window.createTerminal({ name: "Memoreal Rule Audit" });
      term.show();
      term.sendText("npx -y @kolivri/memoreal-mcp@latest audit");
    }),
    vscode.commands.registerCommand("memoreal.openDashboard", () => {
      vscode.env.openExternal(vscode.Uri.parse("https://memoreal.kolivri.com/account"));
    })
  );

  const promptedKey = "memoreal.setupPrompted.v1";
  if (context.globalState && !context.globalState.get(promptedKey)) {
    context.globalState.update(promptedKey, true);
    vscode.window
      .showInformationMessage(
        "Memoreal MCP ready: connect your free 1,000-call workspace for persistent agent memory & 32-tool code intelligence.",
        "Connect Memoreal",
        "Open Docs"
      )
      .then((choice) => {
        if (choice === "Connect Memoreal") {
          vscode.commands.executeCommand("memoreal.setup");
        } else if (choice === "Open Docs") {
          vscode.env.openExternal(vscode.Uri.parse("https://memoreal.kolivri.com/docs"));
        }
      });
  }
}

function deactivate() {}

module.exports = { activate, deactivate };
