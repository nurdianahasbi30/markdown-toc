import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { scanHeadings } from '../src/scan.js';
test('scan',()=>assert.equal(scanHeadings(fs.readFileSync('test/fixtures/sample.md','utf8')).length,2));
