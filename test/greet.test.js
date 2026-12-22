'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { greet } = require('../greet.js');
test('greets a name', () => assert.equal(greet('Ada'), 'Hello, Ada.'));
test('greets the world without a name', () => assert.equal(greet(), 'Hello, world.'));
test('greets two names', () => assert.equal(greet(['Ada', 'Ben']), 'Hello, Ada and Ben.'));
test('greets three names', () => assert.equal(greet(['Ada', 'Ben', 'Cleo']), 'Hello, Ada, Ben and Cleo.'));
test('takes a list of one name', () => assert.equal(greet(['Ada']), 'Hello, Ada.'));
test('greets the world for an empty list', () => assert.equal(greet([]), 'Hello, world.'));
test('drops empty names', () => assert.equal(greet(['', 'Ada']), 'Hello, Ada.'));

test('greets loudly', () => assert.equal(greet('Ada', { loud: true }), 'HELLO, ADA!'));
test('greets the world loudly without a name', () => assert.equal(greet(undefined, { loud: true }), 'HELLO, WORLD!'));
test('greets several names loudly', () => assert.equal(greet(['Ada', 'Ben', 'Cleo'], { loud: true }), 'HELLO, ADA, BEN AND CLEO!'));
