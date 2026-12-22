'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { execFileSync } = require('node:child_process');
const { join } = require('node:path');
const { greet } = require('../greet.js');
test('greets a name', () => assert.equal(greet('Ada'), 'Hello, Ada.'));
test('greets the world without a name', () => assert.equal(greet(), 'Hello, world.'));
test('greets loudly', () => assert.equal(greet('Ada', { loud: true }), 'HELLO, ADA!'));
test('greets the world loudly without a name', () => assert.equal(greet(undefined, { loud: true }), 'HELLO, WORLD!'));
test('takes --loud on the command before or after the name', () => {
  const run = (...args) => execFileSync(process.execPath, [join(__dirname, '../greet.js'), ...args], { encoding: 'utf8' });
  assert.equal(run('--loud', 'Ada'), 'HELLO, ADA!\n');
  assert.equal(run('Ada', '--loud'), 'HELLO, ADA!\n');
});
