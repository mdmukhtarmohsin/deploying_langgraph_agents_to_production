const vscode = require('vscode');
const { exec } = require('child_process');

function activate(context) {
    let disposable = vscode.commands.registerCommand('extension.runCommand', runCommand);
    context.subscriptions.push(disposable);
}

function runCommand() {
    vscode.window.showInputBox({ prompt: 'Enter command to run' }).then(command => {
        if (command) {
            executeCommand(command);
        }
    });
}

function executeCommand(command) {
    const terminal = vscode.window.createTerminal('Command Executor');
    terminal.sendText(command);
    terminal.show();
    
    terminal.processId.then(pid => {
        vscode.window.onDidCloseTerminal(closedTerminal => {
            if (closedTerminal.processId === pid) {
                readTerminalOutput(pid);
            }
        });
    });
}

function readTerminalOutput(pid) {
    // Placeholder for reading terminal output
    // In a real implementation, you would capture the output from the terminal
    vscode.window.showInformationMessage(`Command executed with PID: ${pid}`);
}

function handleAsyncExecution(command) {
    return new Promise((resolve, reject) => {
        exec(command, (error, stdout, stderr) => {
            if (error) {
                reject(`Error: ${stderr}`);
            } else {
                resolve(stdout);
            }
        });
    });
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};