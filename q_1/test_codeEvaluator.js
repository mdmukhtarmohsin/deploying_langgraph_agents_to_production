const assert = require('assert');
const { runCommand, readTerminalOutput, handleAsyncExecution } = require('./codeEvaluator');

// Test suite for the code evaluation engine
describe('Code Evaluation Engine Tests', () => {
    
    // Test for running a simple command
    it('should execute a simple command and return output', async () => {
        const command = 'echo Hello, World!';
        const expectedOutput = 'Hello, World!';
        
        const output = await runCommand(command);
        assert.strictEqual(output.trim(), expectedOutput);
    });

    // Test for handling syntax errors
    it('should detect syntax errors in code', async () => {
        const codeWithError = 'const a = ;'; // Missing value
        const expectedError = 'SyntaxError: Unexpected token';
        
        const error = await handleAsyncExecution(() => eval(codeWithError));
        assert.ok(error.message.includes(expectedError));
    });

    // Test for reading terminal output
    it('should read terminal output correctly', async () => {
        const command = 'ls'; // List directory contents
        const output = await runCommand(command);
        
        const parsedOutput = readTerminalOutput(output);
        assert.ok(Array.isArray(parsedOutput));
    });

    // Test for long-running command execution
    it('should handle long-running processes', async () => {
        const command = 'sleep 2'; // Sleep for 2 seconds
        const startTime = Date.now();
        
        await handleAsyncExecution(() => runCommand(command));
        const duration = Date.now() - startTime;
        
        assert.ok(duration >= 2000); // Ensure it took at least 2 seconds
    });

    // Test for linting integration
    it('should lint code and return issues', async () => {
        const codeToLint = 'const a = 1\nconst b = 2\nconst c = a + b'; // No issues
        const lintResults = await lintCode(codeToLint);
        
        assert.strictEqual(lintResults.length, 0); // Expect no linting issues
    });
});

// Mock function for linting code
async function lintCode(code) {
    // Simulate linting process
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([]); // No issues found
        }, 100);
    });
}