'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const { greet } = require('../greet.js');

// The same literal is used for input and expected text, so no normalisation can differ.
const run = (...args) =>
  execFileSync(process.execPath, [path.join(__dirname, '../greet.js'), ...args], { encoding: 'utf8' });

test('greets a name with a space as it is', () => {
  assert.equal(greet('Mary Ann'), 'Hello, Mary Ann.');
  assert.equal(run('Mary Ann'), 'Hello, Mary Ann.\n');
});

test('greets a name with an umlaut as it is', () => {
  assert.equal(greet('Jürgen'), 'Hello, Jürgen.');
  assert.equal(run('Jürgen'), 'Hello, Jürgen.\n');
});

test("greets a name with an apostrophe as it is", () => {
  assert.equal(greet("O'Brien"), "Hello, O'Brien.");
  assert.equal(run("O'Brien"), "Hello, O'Brien.\n");
});

test('greets four names in one sentence, in the function and in the command', () => {
  assert.equal(greet(['Ada', 'Ben', 'Cleo', 'Dan']), 'Hello, Ada, Ben, Cleo and Dan.');
  assert.equal(run('Ada', 'Ben', 'Cleo', 'Dan'), 'Hello, Ada, Ben, Cleo and Dan.\n');
});

test('greets a name with a hyphen as it is', () => {
  assert.equal(greet('Anna-Lena'), 'Hello, Anna-Lena.');
  assert.equal(run('Anna-Lena'), 'Hello, Anna-Lena.\n');
});
