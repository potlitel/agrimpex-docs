#!/usr/bin/env node
import {createHash} from 'node:crypto';
import {createReadStream} from 'node:fs';
import {readdir, writeFile} from 'node:fs/promises';
import path from 'node:path';

const directory = path.resolve(process.argv[2] ?? 'dist');
const outputName = process.argv[3] ?? 'SHA256SUMS.txt';
const INSTALLER_PATTERN = /\.(AppImage|deb|exe|dmg)$/i;

const files = (await readdir(directory))
  .filter((file) => INSTALLER_PATTERN.test(file))
  .sort((a, b) => a.localeCompare(b));

if (files.length === 0) {
  console.error(`No se encontraron instaladores en ${directory}`);
  process.exit(1);
}

const lines = [];

for (const file of files) {
  const hash = createHash('sha256');
  await new Promise((resolve, reject) => {
    createReadStream(path.join(directory, file))
      .on('data', (chunk) => hash.update(chunk))
      .on('end', resolve)
      .on('error', reject);
  });
  lines.push(`${hash.digest('hex')}  ${file}`);
}

const outputPath = path.join(directory, outputName);
await writeFile(outputPath, `${lines.join('\n')}\n`, 'utf8');

console.log(`Checksums escritos en ${outputPath}`);
console.log(lines.join('\n'));
