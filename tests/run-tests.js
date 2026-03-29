#!/usr/bin/env node
// ═══════════════════════════════════════════════════════
//  CCA-F Study Portal — Node.js Test Runner
//  Usage: node tests/run-tests.js
//  Or:    npm test
// ═══════════════════════════════════════════════════════

const fs = require('fs');
const path = require('path');

// Set up global environment to simulate browser
global.localStorage = {
  _data: {},
  getItem(key) { return this._data[key] ?? null; },
  setItem(key, val) { this._data[key] = val; },
  removeItem(key) { delete this._data[key]; }
};

// Load data.js - strip window.X = X exports and eval in global scope
const dataPath = path.join(__dirname, '../src/data.js');
let dataCode = fs.readFileSync(dataPath, 'utf8');
dataCode = dataCode
  .replace(/window\.CURRICULUM\s*=\s*CURRICULUM;/g, 'global.CURRICULUM = CURRICULUM;')
  .replace(/window\.RESOURCES\s*=\s*RESOURCES;/g, 'global.RESOURCES = RESOURCES;')
  .replace(/window\.FLASHCARDS\s*=\s*FLASHCARDS;/g, 'global.FLASHCARDS = FLASHCARDS;')
  .replace(/window\.QUESTIONS\s*=\s*QUESTIONS;/g, 'global.QUESTIONS = QUESTIONS;');
eval(dataCode);

// Load test file
const testsPath = path.join(__dirname, 'tests.js');
const testsCode = fs.readFileSync(testsPath, 'utf8');
eval(testsCode);

// Run tests
const results = runAllTests();

// Exit with appropriate code
process.exit(results.failed > 0 ? 1 : 0);
