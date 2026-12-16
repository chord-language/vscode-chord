const vscode = require("vscode");

const KEYWORDS = [
  "audible", "muted", "harmonize", "note", "chord", "notes",
  "func", "init", "self", "void", "const", "import", "as",
  "if", "else", "for", "in", "while", "switch", "case", "default",
  "break", "continue", "return", "true", "false",
  "int", "float", "bool", "string", "char", "byte"
];

const BUILTINS = [
  "print", "println", "read_line", "len", "bytes", "str_from_bytes", "panic",
  "int", "float", "bool", "str", "char", "byte"
];

const SLICE_METHODS = [
  "append", "extend", "insert", "remove", "pop", "clear"
];

function getChordTerminal() {
  const existing = vscode.window.terminals.find((t) => t.name === "Chord");
  if (existing && existing.exitStatus === undefined) {
    return existing;
  }
  return vscode.window.createTerminal("Chord");
}

async function runChordCommand(subcommand) {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    return;
  }

  const doc = editor.document;
  if (doc.isDirty) {
    await doc.save();
  }

  const cfg = vscode.workspace.getConfiguration("chord");
  const exe = cfg.get("executablePath", "chord");
  const term = getChordTerminal();
  term.show(true);
  term.sendText(`${exe} ${subcommand} "${doc.fileName}"`);
}

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand("chord.playFile", () => runChordCommand("play")),
    vscode.commands.registerCommand("chord.checkFile", () => runChordCommand("check"))
  );

  const provider = vscode.languages.registerCompletionItemProvider("chord", {
    provideCompletionItems(document, position) {
      const linePrefix = document.lineAt(position).text.substr(0, position.character);

      if (linePrefix.endsWith(".")) {
        return SLICE_METHODS.map((m) => {
          const item = new vscode.CompletionItem(m, vscode.CompletionItemKind.Method);
          item.detail = "slice method";
          return item;
        });
      }

      const items = [];
      for (const kw of KEYWORDS) {
        const item = new vscode.CompletionItem(kw, vscode.CompletionItemKind.Keyword);
        item.detail = "keyword";
        items.push(item);
      }
      for (const fn of BUILTINS) {
        const item = new vscode.CompletionItem(fn, vscode.CompletionItemKind.Function);
        item.detail = "built-in function";
        items.push(item);
      }
      return items;
    }
  }, ".");

  context.subscriptions.push(provider);
}

function deactivate() {}

module.exports = { activate, deactivate };