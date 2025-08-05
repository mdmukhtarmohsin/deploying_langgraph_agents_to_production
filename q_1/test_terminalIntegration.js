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

// Test cases for terminal integration
describe('Terminal Integration Tests', () => {
    it('should execute a simple command', async () => {
        const output = await handleAsyncExecution('echo Hello, World!');
        assert.strictEqual(output[0], 'Hello, World!');
    });

    it('should handle command execution error', async () => {
        const output = await handleAsyncExecution('invalid_command');
        assert.strictEqual(output.length, 0);
    });

    it('should read terminal output correctly', () => {
        const output = readTerminalOutput('Line 1\nLine 2\nLine 3');
        assert.deepStrictEqual(output, ['Line 1', 'Line 2', 'Line 3']);
    });
});

// Run the tests
if (require.main === module) {
    describe('Run Tests', function() {
        this.timeout(5000); // Set timeout for async tests
        run();
    });
}