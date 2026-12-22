'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { greet } = require('../greet.js');
test('greets a name', () => assert.equal(greet('Ada'), 'Hello, Ada.'));
test('greets the world without a name', () => assert.equal(greet(), 'Hello, world.'));
