import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {

    type StripMode = "cubemx" | "all-c-comments" | "doxygen";

    function getPatterns(mode: StripMode) {
        if (mode === "doxygen") {
            return [
                /\/\*\*[\s\S]*?\*\//g,
                /\/\/\/.*$/gm,
                /\/\/!.*$/gm
            ];
        }

        if (mode === "all-c-comments") {
            return [
                /\/\*[\s\S]*?\*\//g,
                /\/\/.*$/gm
            ];
        }

        return [
            // USER CODE markers
            /\/\*\s*USER CODE BEGIN.*?\*\//gs,
            /\/\*\s*USER CODE END.*?\*\//gs,

            // Decorative section comments
            /\/\*\s*[A-Za-z0-9 _()]+-+\*\/\s*/g,

            // Blank banner comments
            /\/\*\*[*\s]+\*\//g
        ];
    }

    function normalizeWhitespace(text: string) {
        return text
            .replace(/[ \t]+$/gm, "")
            .replace(/(?:\r?\n[ \t]*){2,}/g, "\n\n");
    }

    // STATUS BAR
    const statusBar = vscode.window.createStatusBarItem(
        vscode.StatusBarAlignment.Left,
        100
    );
    statusBar.hide();
    context.subscriptions.push(statusBar);

    const disposable = vscode.commands.registerCommand(
        "cubemx.stripComments",
        async () => {

            const editor = vscode.window.activeTextEditor;
            if (!editor) {
                return;
            }

            const document = editor.document;
            let text = document.getText();

            const mode = await vscode.window.showQuickPick(
                [
                    { label: "Strip CubeMX comments", value: "cubemx" as const },
                    { label: "Strip all C comments", value: "all-c-comments" as const },
                    { label: "Strip Doxygen comments", value: "doxygen" as const }
                ],
                { placeHolder: "Choose which comments to remove" }
            );

            if (!mode) {
                return;
            }

            let removedCount = 0;

            for (const p of getPatterns(mode.value)) {
                text = text.replace(p, () => {
                    removedCount++;
                    return "";
                });
            }

            text = normalizeWhitespace(text);

            const fullRange = new vscode.Range(
                document.positionAt(0),
                document.positionAt(document.getText().length)
            );

            await editor.edit(edit => {
                edit.replace(fullRange, text);
            });

            const noun = removedCount === 1 ? "comment" : "comments";

            statusBar.text = `$(check) Removed ${removedCount} ${noun}`;
            statusBar.tooltip = "CubeMX Strip Comments";
            statusBar.show();

            setTimeout(() => {
                statusBar.hide();
            }, 5000);
        }
    );

    context.subscriptions.push(disposable);
}

export function deactivate() {}