'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const { greet } = require('../greet.js');
test('greets a name', () => assert.equal(greet('Ada'), 'Hello, Ada.'));
test('greets the world without a name', () => assert.equal(greet(), 'Hello, world.'));
test('greets two names', () => assert.equal(greet(['Ada', 'Ben']), 'Hello, Ada and Ben.'));
test('greets three names', () => assert.equal(greet(['Ada', 'Ben', 'Cleo']), 'Hello, Ada, Ben and Cleo.'));
test('takes a list of one name', () => assert.equal(greet(['Ada']), 'Hello, Ada.'));
test('greets the world for an empty list', () => assert.equal(greet([]), 'Hello, world.'));
test('drops empty names', () => assert.equal(greet(['', 'Ada']), 'Hello, Ada.'));

const run = (...args) =>
  execFileSync(process.execPath, [path.join(__dirname, '../greet.js'), ...args], { encoding: 'utf8' });
test('the command line greets every name', () => assert.equal(run('Ada', 'Ben', 'Cleo'), 'Hello, Ada, Ben and Cleo.\n'));
test('the command line greets the world without a name', () => assert.equal(run(), 'Hello, world.\n'));
test('the command line skips options', () => assert.equal(run('Ada', '--loud'), 'Hello, Ada.\n'));
