#!/usr/bin/env node
import fs from 'node:fs';
import { scanHeadings } from '../src/scan.js';
import { renderToc } from '../src/render.js';
console.log(renderToc(scanHeadings(fs.readFileSync(process.argv[2],'utf8'))));
