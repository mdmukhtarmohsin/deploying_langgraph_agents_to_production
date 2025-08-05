const assert = require('assert');
const { exec } = require('child_process');

// Function to run a command in the terminal
function runCommand(command) {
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

// Function to read terminal output
function readTerminalOutput(output) {
    return output.trim().split('\n');
}

// Function to handle asynchronous execution
async function handleAsyncExecution(command) {
    try {
        const output = await runCommand(command);
        return readTerminalOutput(output);
    } catch (error) {
        console.error(error);
        return [];
    }
}

// Test cases for command execution
describe('Command Executor Tests', () => {
    it('should execute a simple command', async () => {
        const output = await handleAsyncExecution('echo Hello, World!');
        assert.strictEqual(output[0], 'Hello, World!');
    });

    it('should handle command errors gracefully', async () => {
        const output = await handleAsyncExecution('invalid_command');
        assert.strictEqual(output.length, 0);
    });

    it('should execute a command and return multiple lines', async () => {
        const output = await handleAsyncExecution('echo -e "Line 1\nLine 2"');
        assert.deepStrictEqual(output, ['Line 1', 'Line 2']);
    });
});

// Run the tests
if (require.main === module) {
    describe('Command Executor Tests', () => {
        // Execute the tests
        run();
    });
}