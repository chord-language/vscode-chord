# Chord for Visual Studio Code

Language support for the [Chord](https://github.com/chord-language/chord) programming language (`.chr` files).

## QuickStart

1. Install the extension.
2. Make sure [Chord](https://github.com/chord-language/chord) is installed and available on your `PATH`.
3. Open a `.chr` file to activate syntax highlighting, snippets, and the **Play** / **Check** commands.

## Features

Before LSP support arrives, the extension provides:

- **Syntax highlighting** for Chord keywords, visibility modifiers (`audible`, `harmonize`, `muted`), `note`/`chord` types, numbers, strings, and comments.
- **Editing support** including bracket matching, auto-closing pairs, and `//` / `/* ... */` comment toggling.
- **Code snippets** (`main`, `note`, `chord`, `func`, `init`, `fori`, `forin`, `println`).
- **`.chr` file icon**.
- **Play** and **Check** commands in the top-right editor run menu (`chord play` and `chord check`).

## Prerequisites

- **[Chord](https://github.com/chord-language/chord)** installed and available on your `PATH` (required for the **Play** and **Check** commands).

## Manual Installation

If you prefer installing manually, clone this repository into your editor's extensions directory:

**Windows (PowerShell):**
```powershell
git clone https://github.com/chord-language/vscode-chord.git "$env:USERPROFILE\.vscode\extensions\chord-language.chord"

```

**macOS / Linux:**

```bash
git clone https://github.com/chord-language/vscode-chord.git ~/.vscode/extensions/chord-language.chord

```

Then run **Developer: Reload Window** from the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`) or restart your editor.

## License

This project is licensed under the [Apache-2.0](LICENSE) license.