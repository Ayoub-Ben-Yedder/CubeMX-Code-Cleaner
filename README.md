# CubeMX Code Cleaner

<p align="center">
	<img src="icon.png" alt="Extension Icon" width="160" />
</p>

CubeMX Code Cleaner is a Visual Studio Code extension that removes CubeMX-generated comments from C and C++ files.

## Features

- Strips CubeMX comments from the active C or C++ file.
- Adds a right-click command in the editor context menu.

## Usage

1. Open a `.c`, `.cpp`, `.h`, or `.hpp` file.
2. Right-click inside the editor.
3. Select `Strip CubeMX Comments`.

## Install Locally

### From Releases (.vsix)

1. Download the latest `.vsix` from the Releases page for this repository.
2. In VS Code open the Extensions view, click the `...` menu and choose "Install from VSIX...", then select the downloaded file.

Or from the command line:

```bash
code --install-extension path/to/cubemx-code-cleaner-0.0.1.vsix
```

### From source

1. `npm install`
2. `npm run compile`
3. `vsce package` to create the `.vsix` file
4. Install the generated `.vsix` as described in "From Releases (.vsix)" above.

## Development

```bash
npm install
npm run compile
vsce package
```