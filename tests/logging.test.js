const { execFileSync } = require('child_process');
const path = require('path');

const phpPath = process.env.PHP_PATH || 'php';

function runLoggingTest() {
    return execFileSync(
        phpPath,
        [
            path.join(__dirname, 'logging_runner.php'),
            'success'
        ],
        {
            encoding: 'utf8',
            env: process.env,
            timeout: 15000
        }
    ).trim();
}

describe('LocalConnect Error Logging - Week 11', () => {

    test('successfully records an error in the database', () => {
        const result = runLoggingTest();

        expect(result).toBe('true');
    });

});
