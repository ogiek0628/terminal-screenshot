const vscode = require("vscode");

function activate(context) {
  // 1) Webview panel を保持する（複数回実行したときに再利用するため）
  let panel = null;

  // 2) ターミナル出力イベント購読（proposed API）
  //    ※ enabledApiProposals: ["terminalDataWriteEvent"] が必要
  const terminalDataDisposable = vscode.window.onDidWriteTerminalData((e) => {
    // panel が開いているときだけ Webview に流す
    if (!panel) return;

    panel.webview.postMessage({
      type: "append",
      data: e.data,
      terminalName: e.terminal?.name
    });
  });

  context.subscriptions.push(terminalDataDisposable);

  // 3) コマンド：Webview を開く
  const cmd = vscode.commands.registerCommand("terminal-screenshot.save", () => {
    if (panel) {
      panel.reveal(vscode.ViewColumn.Beside);
      return;
    }

    panel = vscode.window.createWebviewPanel(
      "terminalPreview",
      "Terminal Preview",
      vscode.ViewColumn.Beside,
      { enableScripts: true }
    );

    panel.webview.html = getHtml();

    // Webview を閉じたら参照を消す（重要）
    panel.onDidDispose(() => {
      panel = null;
    });
  });

  context.subscriptions.push(cmd);
}

function getHtml() {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body {
      margin: 0;
      background: #1e1e1e;
      color: #d4d4d4;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
    }
    #terminal {
      padding: 12px;
      white-space: pre-wrap;  /* 折り返し */
      word-break: break-word;
      height: 100vh;
      overflow: auto;
      box-sizing: border-box;
    }
    .hint {
      opacity: 0.7;
      margin-bottom: 8px;
    }
  </style>
</head>
<body>
  <div id="terminal">
    <div class="hint">Terminal Preview Ready… (listening terminalDataWriteEvent)</div>
  </div>

  <script>
    const terminal = document.getElementById("terminal");

    window.addEventListener("message", (event) => {
      const msg = event.data;
      if (msg?.type === "append") {
        terminal.append(document.createTextNode(msg.data));
        terminal.scrollTop = terminal.scrollHeight;
      }
    });
  </script>
</body>
</html>
`;
}

function deactivate() {}

module.exports = { activate, deactivate };
