# CubeMX Code Cleaner

CubeMX Code Cleaner is a Visual Studio Code extension that removes CubeMX-generated comments from C and C++ files.

## Features

- Strips CubeMX comments from the active C or C++ file.
- Adds a right-click command in the editor context menu.

## Usage

1. Open a `.c`, `.cpp`, `.h`, or `.hpp` file.
2. Right-click inside the editor.
3. Select `Strip CubeMX Comments`.

## Install Locally

1. Package the extension with `vsce package`.
2. Install the generated `.vsix` file in VS Code.

## Development

- `npm install`
- `npm run compile`
- `vsce package`