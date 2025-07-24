import test from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from '../src/slug.js';
test('slug',()=>assert.equal(slugify('Hello World'),'hello-world'));
