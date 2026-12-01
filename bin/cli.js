#!/usr/bin/env node

'use strict';

const translator = require('../src/index');
const version = require('../package.json').version;
const minimist = require('minimist');

const argv = minimist(process.argv.slice(2), {
    boolean: ['help', 'version'],
    // Keep positional arguments as strings, so "48600123456" is not cast
    // to a number and leading zeros are preserved.
    string: ['_'],
    alias: {
        h: 'help',
        V: 'version'
    }
});

// Display version
if (argv.version) {
    console.log(version);
    process.exit(0);
}

// Display help
if (argv.help || argv._.length === 0) {
    console.log('Usage: mobile-keyboard-translator [options] [--] <number>');
    console.log('');
    console.log('Options:');
    console.log('  -V, --version  output the version number');
    console.log('  -h, --help     output usage information');
    console.log('');
    console.log('Use -- before a number that starts with a dash, e.g.:');
    console.log('  mobile-keyboard-translator -- -800-ABC');
    process.exit(0);
}

// Translate phone number
const phoneNumber = String(argv._[0]);
const translatedNumber = translator.translate(phoneNumber);
console.log(translatedNumber);
