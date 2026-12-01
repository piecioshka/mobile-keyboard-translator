'use strict';

const path = require('path');
const { spawnSync } = require('child_process');

const cliPath = path.join(__dirname, '../../../bin/cli.js');

function runCli(args) {
    return spawnSync(process.execPath, [cliPath, ...args], { encoding: 'utf8' });
}

describe('CLI', () => {
    it('should translate a phone number with letters', () => {
        const result = runCli(['1-800-FLOWERS']);
        expect(result.status).toEqual(0);
        expect(result.stdout).toEqual('1-800-3569377\n');
    });

    it('should accept a phone number made only of digits', () => {
        const result = runCli(['48600123456']);
        expect(result.stderr).toEqual('');
        expect(result.status).toEqual(0);
        expect(result.stdout).toEqual('48600123456\n');
    });

    it('should keep leading zeros of a digits-only number', () => {
        const result = runCli(['0048600123456']);
        expect(result.status).toEqual(0);
        expect(result.stdout).toEqual('0048600123456\n');
    });

    it('should accept a number starting with a dash after --', () => {
        const result = runCli(['--', '-800-ABC']);
        expect(result.status).toEqual(0);
        expect(result.stdout).toEqual('-800-222\n');
    });

    it('should accept a digits-only number starting with a dash after --', () => {
        const result = runCli(['--', '-800123']);
        expect(result.status).toEqual(0);
        expect(result.stdout).toEqual('-800123\n');
    });

    it('should print usage with --help', () => {
        const result = runCli(['--help']);
        expect(result.status).toEqual(0);
        expect(result.stdout).toContain('Usage: mobile-keyboard-translator');
    });
});
